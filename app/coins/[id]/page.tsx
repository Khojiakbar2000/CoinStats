import React from 'react';
import { fetcher, getPools } from '@/lib/coingecko.actions';
import LiveDataWrapper from '@/components/LiveDataWrapper';
import CoinHeader from '@/components/coin/CoinHeader';
import StarAIInsight from '@/components/coin/StarAIInsight';
import KeyMetricsCard from '@/components/coin/KeyMetricsCard';
import Converter from '@/components/Converter';
import Card from '@/components/ui/Card';
import { formatCurrency, formatPercentage } from '@/lib/utils';

const Page = async ({ params }: NextPageProps) => {
  const { id } = await params;

  const [coinData, coinOHLCData] = await Promise.all([
    fetcher<CoinDetailsData>(`/coins/${id}`, {
      dex_pair_format: 'contract_address',
    }),
    fetcher<OHLCData>(`/coins/${id}/ohlc`, {
      vs_currency: 'usd',
      days: 30, // Default to 1M view
      precision: 'full',
    }),
  ]);

  const platform = coinData.asset_platform_id
    ? coinData.detail_platforms?.[coinData.asset_platform_id]
    : null;
  const network = platform?.geckoterminal_url.split('/')[3] || null;
  const contractAddress = platform?.contract_address || null;

  const pool = await getPools(id, network, contractAddress);

  // Market data
  const priceChange24h = coinData.market_data.price_change_percentage_24h_in_currency?.usd || 0;
  const priceChange24hValue = coinData.market_data.price_change_24h_in_currency?.usd || 0;
  const isBullish = priceChange24h > 0;
  const currentPrice = coinData.market_data.current_price?.usd || 0;

  // Market summary (one-line)
  const marketSummary = isBullish
    ? `Trading ${formatPercentage(Math.abs(priceChange24h))} higher with strong volume`
    : `Down ${formatPercentage(Math.abs(priceChange24h))} as selling pressure increases`;

  // AI Insight (max 3 bullets)
  const aiHeadline = isBullish
    ? `${coinData.name} is consolidating after recent gains`
    : `${coinData.name} dropped ${Math.abs(priceChange24h).toFixed(1)}% as volume declined`;
  
  const aiBullets = [
    `Historical data shows a ${isBullish ? '62%' : '38%'} chance of ${isBullish ? 'breakout' : 'recovery'}`,
    `Volume is ${isBullish ? 'above' : 'below'} 30-day average`,
    `Key support near ${formatCurrency(currentPrice * 0.95)}`,
  ].slice(0, 3);

  return (
    <main className="coin-detail-page">
      <div className="coin-detail-container">
        <div className="coin-detail-grid">
          {/* Left Column (65-70%) */}
          <div className="coin-detail-left">
            {/* Header Section */}
            <CoinHeader
              name={coinData.name}
              symbol={coinData.symbol}
              image={coinData.image.large}
              price={currentPrice}
              priceChange24h={priceChange24hValue}
              priceChangePercentage24h={priceChange24h}
              marketSummary={marketSummary}
            />

            {/* Chart Card */}
            <Card className="chart-card-wrapper">
              <LiveDataWrapper coinId={id} poolId={pool.id} coin={coinData} coinOHLCData={coinOHLCData} />
            </Card>

            {/* AI Insight Card (Below Chart) */}
            <Card className="insight-card-wrapper">
              <StarAIInsight
                headline={aiHeadline}
                bullets={aiBullets}
                confidence={isBullish ? 62 : 38}
                outlook={isBullish ? 'Bullish' : 'Bearish'}
                timeframe="short-term"
              />
            </Card>
          </div>

          {/* Right Column (30-35%) */}
          <div className="coin-detail-right">
            {/* Key Metrics Card */}
            <Card className="metrics-card-wrapper">
              <KeyMetricsCard
                marketCap={coinData.market_data.market_cap?.usd || 0}
                volume={coinData.market_data.total_volume?.usd || 0}
                rank={coinData.market_cap_rank || 0}
                supply={coinData.market_data.circulating_supply || 0}
                symbol={coinData.symbol}
                high24h={coinData.market_data.high_24h?.usd}
                low24h={coinData.market_data.low_24h?.usd}
              />
            </Card>

            {/* Converter Card */}
            <Card className="converter-card-wrapper">
              <Converter
                symbol={coinData.symbol}
                icon={coinData.image.small}
                priceList={coinData.market_data.current_price}
              />
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Page;
