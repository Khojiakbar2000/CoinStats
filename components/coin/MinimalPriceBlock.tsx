'use client';

import { formatCurrency, formatPercentage } from '@/lib/utils';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MinimalPriceBlockProps {
  price: number;
  change24h: number;
  changePercentage24h: number;
  change30d: number;
  changePercentage30d: number;
}

const MinimalPriceBlock = ({
  price,
  change24h,
  changePercentage24h,
  change30d,
  changePercentage30d,
}: MinimalPriceBlockProps) => {
  const is24hUp = changePercentage24h > 0;
  const is30dUp = changePercentage30d > 0;

  return (
    <div className="minimal-price-block">
      <div className="price-main">
        <span className="price-value">{formatCurrency(price, 0)}</span>
      </div>
      <div className="price-changes">
        <div className="price-change-item">
          <span className="price-change-label">Today</span>
          <span className={cn('price-change-value', is24hUp ? 'text-up' : 'text-down')}>
            {is24hUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {formatPercentage(Math.abs(changePercentage24h))}
          </span>
        </div>
        <div className="price-change-item">
          <span className="price-change-label">30D</span>
          <span className={cn('price-change-value', is30dUp ? 'text-up' : 'text-down')}>
            {is30dUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {formatPercentage(Math.abs(changePercentage30d))}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MinimalPriceBlock;


