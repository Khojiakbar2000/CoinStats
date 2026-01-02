import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';

interface CompactStatsStripProps {
  symbol: string;
  icon: string;
  marketCap: number;
  volume: number;
  rank: number;
}

const CompactStatsStrip = ({ symbol, icon, marketCap, volume, rank }: CompactStatsStripProps) => {
  return (
    <div className="compact-stats-strip">
      <div className="stats-item">
        <Image src={icon} alt={symbol} width={20} height={20} />
        <span className="stats-label">{symbol.toUpperCase()}</span>
        <span className="stats-separator">→</span>
        <span className="stats-label">USD</span>
      </div>
      <div className="stats-divider" />
      <div className="stats-item">
        <span className="stats-label">Market Cap</span>
        <span className="stats-value">{formatCurrency(marketCap)}</span>
      </div>
      <div className="stats-divider" />
      <div className="stats-item">
        <span className="stats-label">Volume</span>
        <span className="stats-value">{formatCurrency(volume)}</span>
      </div>
      <div className="stats-divider" />
      <div className="stats-item">
        <span className="stats-label">Rank</span>
        <span className="stats-value">#{rank}</span>
      </div>
    </div>
  );
};

export default CompactStatsStrip;


