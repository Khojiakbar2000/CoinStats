import { formatCurrency } from '@/lib/utils';

interface KeyMetricsCardProps {
  marketCap: number;
  volume: number;
  rank: number;
  supply: number;
  symbol: string;
  high24h?: number;
  low24h?: number;
}

const KeyMetricsCard = ({
  marketCap,
  volume,
  rank,
  supply,
  symbol,
  high24h,
  low24h,
}: KeyMetricsCardProps) => {
  const metrics = [
    { label: 'Market Cap', value: formatCurrency(marketCap) },
    { label: 'Volume (24h)', value: formatCurrency(volume) },
    { label: 'Rank', value: `#${rank}` },
    { label: 'Circulating Supply', value: `${(supply / 1000000).toFixed(1)}M ${symbol.toUpperCase()}` },
    ...(high24h ? [{ label: '24h High', value: formatCurrency(high24h) }] : []),
    ...(low24h ? [{ label: '24h Low', value: formatCurrency(low24h) }] : []),
  ];

  return (
    <div className="key-metrics-card">
      <h3 className="metrics-title">Key Metrics</h3>
      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-item">
            <span className="metric-label">{metric.label}</span>
            <span className="metric-value">{metric.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyMetricsCard;


