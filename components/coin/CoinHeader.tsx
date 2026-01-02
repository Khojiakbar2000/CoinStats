import Image from 'next/image';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CoinHeaderProps {
  name: string;
  symbol: string;
  image: string;
  price: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
  marketSummary: string;
}

const CoinHeader = ({
  name,
  symbol,
  image,
  price,
  priceChange24h,
  priceChangePercentage24h,
  marketSummary,
}: CoinHeaderProps) => {
  const isUp = priceChangePercentage24h > 0;

  return (
    <div className="coin-header-section">
      <div className="coin-header-main">
        <div className="coin-header-left">
          <Image src={image} alt={name} width={64} height={64} className="coin-header-icon" />
          <div className="coin-header-info">
            <div className="coin-header-name-row">
              <h1 className="coin-header-name">{name}</h1>
              <span className="coin-header-ticker">{symbol.toUpperCase()}</span>
            </div>
            <p className="coin-header-summary">{marketSummary}</p>
          </div>
        </div>
        <div className="coin-header-right">
          <div className="coin-header-price">{formatCurrency(price)}</div>
          <div className={cn('coin-header-badge', isUp ? 'badge-up' : 'badge-down')}>
            {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {formatPercentage(Math.abs(priceChangePercentage24h))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinHeader;

