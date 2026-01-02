import Image from 'next/image';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CoinHeroProps {
  name: string;
  symbol: string;
  image: string;
  price: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
  marketCap: number;
  volume: number;
  rank: number;
}

const CoinHero = ({
  name,
  symbol,
  image,
  price,
  priceChange24h,
  priceChangePercentage24h,
  marketCap,
  volume,
  rank,
}: CoinHeroProps) => {
  const isUp = priceChangePercentage24h > 0;

  return (
    <div className="coin-hero">
      <div className="hero-main">
        <div className="hero-coin-info">
          <Image src={image} alt={name} width={96} height={96} className="hero-icon" />
          <div>
            <h1 className="hero-name">{name}</h1>
            <p className="hero-symbol">{symbol.toUpperCase()}</p>
          </div>
        </div>
        <div className="hero-price-section">
          <span className="hero-price">{formatCurrency(price)}</span>
          <div className={cn('hero-badge', isUp ? 'badge-up' : 'badge-down')}>
            {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {formatPercentage(Math.abs(priceChangePercentage24h))}
          </div>
        </div>
      </div>
      <div className="hero-stats-row">
        <div className="hero-stat-item">
          <span className="hero-stat-label">Market Cap</span>
          <span className="hero-stat-value">{formatCurrency(marketCap)}</span>
        </div>
        <div className="hero-stat-item">
          <span className="hero-stat-label">Volume (24h)</span>
          <span className="hero-stat-value">{formatCurrency(volume)}</span>
        </div>
        <div className="hero-stat-item">
          <span className="hero-stat-label">Rank</span>
          <span className="hero-stat-value">#{rank}</span>
        </div>
      </div>
    </div>
  );
};

export default CoinHero;


