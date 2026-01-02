'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import {
  getCandlestickConfig,
  getChartConfig,
  LIVE_INTERVAL_BUTTONS,
  PERIOD_BUTTONS,
  PERIOD_CONFIG,
} from '@/constants';
import { CandlestickSeries, createChart, IChartApi, ISeriesApi } from 'lightweight-charts';
import { fetcher } from '@/lib/coingecko.actions';
import { convertOHLCData } from '@/lib/utils';

const CandlestickChart = ({
  children,
  data,
  coinId,
  height = 400,
  initialPeriod = 'daily',
  liveOhlcv = null,
  mode = 'historical',
  liveInterval,
  setLiveInterval,
}: CandlestickChartProps) => {
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const prevOhlcDataLength = useRef<number>(data?.length || 0);

  const [period, setPeriod] = useState(initialPeriod);
  const [ohlcData, setOhlcData] = useState<OHLCData[]>(data ?? []);
  const [isPending, startTransition] = useTransition();
  const fetchErrorRef = useRef<string | null>(null);

  const fetchOHLCData = async (selectedPeriod: Period) => {
    // Prevent retrying if we already have an error for this period
    if (fetchErrorRef.current === selectedPeriod) {
      return;
    }

    try {
      const { days, interval } = PERIOD_CONFIG[selectedPeriod];

      const params: Record<string, string | number> = {
        vs_currency: 'usd',
        days,
        precision: 'full',
      };
      
      // Only include interval if it's defined (Free API doesn't support interval parameter)
      if (interval) {
        params.interval = interval;
      }

      const newData = await fetcher<OHLCData[]>(`/coins/${coinId}/ohlc`, params);

      // Clear error on success
      fetchErrorRef.current = null;

      startTransition(() => {
        setOhlcData(newData ?? []);
      });
    } catch (e) {
      // Store the error to prevent retry loops
      fetchErrorRef.current = selectedPeriod;
      console.error('Failed to fetch OHLCData', e);
      // Don't update state on error to prevent re-renders that might trigger retries
    }
  };

  const handlePeriodChange = (newPeriod: Period) => {
    if (newPeriod === period) return;

    setPeriod(newPeriod);
    fetchOHLCData(newPeriod);
  };

  useEffect(() => {
    const container = chartContainerRef.current;
    if (!container) return;

    const showTime = ['daily', 'weekly', 'monthly'].includes(period);

    // Get the full width of the container
    const containerWidth = container.clientWidth;

    const chart = createChart(container, {
      ...getChartConfig(height || 420, showTime),
      width: containerWidth,
    });
    const series = chart.addSeries(CandlestickSeries, getCandlestickConfig());

    const convertedToSeconds = ohlcData.map(
      (item) => [Math.floor(item[0] / 1000), item[1], item[2], item[3], item[4]] as OHLCData,
    );

    series.setData(convertOHLCData(convertedToSeconds));
    chart.timeScale().fitContent();

    chartRef.current = chart;
    candleSeriesRef.current = series;

    const observer = new ResizeObserver((entries) => {
      if (!entries.length) return;
      const width = entries[0].contentRect.width;
      if (width > 0) {
        chart.applyOptions({ width });
      }
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      chart.remove();
      chartRef.current = null;
      candleSeriesRef.current = null;
    };
  }, [height, period]);

  useEffect(() => {
    if (!candleSeriesRef.current) return;

    const convertedToSeconds = ohlcData.map(
      (item) => [Math.floor(item[0] / 1000), item[1], item[2], item[3], item[4]] as OHLCData,
    );

    let merged: OHLCData[];

    if (liveOhlcv) {
      const liveTimestamp = liveOhlcv[0];

      const lastHistoricalCandle = convertedToSeconds[convertedToSeconds.length - 1];

      if (lastHistoricalCandle && lastHistoricalCandle[0] === liveTimestamp) {
        merged = [...convertedToSeconds.slice(0, -1), liveOhlcv];
      } else {
        merged = [...convertedToSeconds, liveOhlcv];
      }
    } else {
      merged = convertedToSeconds;
    }

    merged.sort((a, b) => a[0] - b[0]);

    const converted = convertOHLCData(merged);
    candleSeriesRef.current.setData(converted);

    const dataChanged = prevOhlcDataLength.current !== ohlcData.length;

    if (dataChanged || mode === 'historical') {
      chartRef.current?.timeScale().fitContent();
      prevOhlcDataLength.current = ohlcData.length;
    }
  }, [ohlcData, period, liveOhlcv, mode]);

  return (
    <div id="candlestick-chart" className={children ? 'chart-card' : 'chart-full-width'}>
      {children && (
        <div className="chart-header">
          <div className="coin-info">{children}</div>

          <div className="period-selector">
            {PERIOD_BUTTONS.map(({ value, label }) => (
              <button
                key={value}
                className={period === value ? 'period-button-active' : 'period-button'}
                onClick={() => handlePeriodChange(value)}
                disabled={isPending}
              >
                {label}
              </button>
            ))}
          </div>

          {liveInterval && (
            <div className="live-interval-selector">
              {LIVE_INTERVAL_BUTTONS.map(({ value, label }) => (
                <button
                  key={value}
                  className={liveInterval === value ? 'period-button-active' : 'period-button'}
                  onClick={() => setLiveInterval && setLiveInterval(value)}
                  disabled={isPending}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Text tabs for full-width chart - positioned top-right */}
      {!children && (
        <div className="chart-controls-wrapper">
          <div className="text-tabs-selector">
            {PERIOD_BUTTONS.map(({ value, label }) => (
              <button
                key={value}
                className={period === value ? 'text-tab-active' : 'text-tab'}
                onClick={() => handlePeriodChange(value)}
                disabled={isPending}
              >
                {label}
              </button>
            ))}
            {liveInterval && (
              <div className="text-tabs-interval">
                {LIVE_INTERVAL_BUTTONS.map(({ value, label }) => (
                  <button
                    key={value}
                    className={liveInterval === value ? 'text-tab-active' : 'text-tab'}
                    onClick={() => setLiveInterval && setLiveInterval(value)}
                    disabled={isPending}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className={children ? 'chart-body' : 'chart-body-full'}>
        <div ref={chartContainerRef} className="chart" style={{ height: height || 500 }} />
      </div>
    </div>
  );
};

export default CandlestickChart;
