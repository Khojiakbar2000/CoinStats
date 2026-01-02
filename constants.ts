import {
  CandlestickSeriesPartialOptions,
  ChartOptions,
  ColorType,
  DeepPartial,
} from 'lightweight-charts';

export const navItems = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Search',
    href: '/',
  },
  {
    label: 'All Coins',
    href: '/coins',
  },
];

const CHART_COLORS = {
  background: 'transparent',
  text: '#475569',
  grid: '#F1F5F9', // Lighter gridlines
  border: '#E6E8EC',
  crosshairVertical: '#94A3B820',
  crosshairHorizontal: '#94A3B810',
  candleUp: '#16A34A', // Muted green
  candleDown: '#DC2626', // Muted red
} as const;

export const getCandlestickConfig = (): CandlestickSeriesPartialOptions => ({
  upColor: CHART_COLORS.candleUp,
  downColor: CHART_COLORS.candleDown,
  wickUpColor: CHART_COLORS.candleUp,
  wickDownColor: CHART_COLORS.candleDown,
  borderVisible: true,
  wickVisible: true,
  priceLineVisible: false,
});

export const getChartConfig = (
  height: number,
  timeVisible: boolean = true,
): DeepPartial<ChartOptions> => ({
  width: 0,
  height,
  layout: {
    background: { type: ColorType.Solid, color: CHART_COLORS.background },
    textColor: CHART_COLORS.text,
    fontSize: 13,
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  grid: {
    vertLines: { visible: false },
    horzLines: { 
      visible: true,
      color: CHART_COLORS.grid,
      style: 0,
      lineWidth: 1,
    },
  },
  rightPriceScale: {
    borderColor: CHART_COLORS.border,
    scaleMargins: {
      top: 0.1,
      bottom: 0.1,
    },
  },
  timeScale: {
    borderColor: CHART_COLORS.border,
    timeVisible,
    secondsVisible: false,
    rightOffset: 12,
  },
  handleScroll: true,
  handleScale: true,
  crosshair: {
    mode: 1,
    vertLine: {
      visible: true,
      color: CHART_COLORS.crosshairVertical,
      width: 1,
      style: 0,
    },
    horzLine: {
      visible: true,
      color: CHART_COLORS.crosshairHorizontal,
      width: 1,
      style: 0,
    },
  },
  localization: {
    priceFormatter: (price: number) =>
      '$' + price.toLocaleString(undefined, { maximumFractionDigits: 2 }),
  },
});

export const PERIOD_CONFIG: Record<
  Period,
  { days: number | string; interval?: 'hourly' | 'daily' }
> = {
  daily: { days: 1 }, // No interval - API returns minute data by default
  weekly: { days: 7 }, // No interval - Free API doesn't support interval parameter
  monthly: { days: 30 }, // No interval - Free API doesn't support interval parameter
  '3months': { days: 90 }, // No interval - Free API doesn't support interval parameter
  '6months': { days: 180 }, // No interval - Free API doesn't support interval parameter
  yearly: { days: 365 }, // No interval - Free API doesn't support interval parameter
  max: { days: 365 }, // Free API limited to 365 days max (Pro API supports 'max' but we use 365 for compatibility)
};

export const PERIOD_BUTTONS: { value: Period; label: string }[] = [
  { value: 'daily', label: '1D' },
  { value: 'weekly', label: '1W' },
  { value: 'monthly', label: '1M' },
  { value: '3months', label: '3M' },
  { value: '6months', label: '6M' },
  { value: 'yearly', label: '1Y' },
  { value: 'max', label: 'Max' },
];

export const LIVE_INTERVAL_BUTTONS: { value: '1s' | '1m'; label: string }[] = [
  { value: '1s', label: '1s' },
  { value: '1m', label: '1m' },
];
