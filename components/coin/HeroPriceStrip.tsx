'use client';

import { formatCurrency, formatPercentage } from '@/lib/utils';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface HeroPriceStripProps {
  name: string;
  symbol: string;
  image: string;
  price: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
  volumeChange24h?: number;
  lastUpdated?: string;
}

const HeroPriceStrip = ({
  name,
  symbol,
  image,
  price,
  priceChange24h,
  priceChangePercentage24h,
  volumeChange24h,
  lastUpdated,
}: HeroPriceStripProps) => {
  const isUp = priceChangePercentage24h > 0;
  const marketMood = isUp ? 'Slightly Bullish' : 'Slightly Bearish';
  
  // Generate "What changed since yesterday?" insight
  const volumeChange = volumeChange24h || 0;
  const volumeChangeText = volumeChange > 0 ? 'increased' : 'declined';
  const volumeChangePercent = Math.abs(volumeChange);
  const yesterdayInsight = `${name} ${isUp ? 'gained' : 'dropped'} ${formatPercentage(Math.abs(priceChangePercentage24h))} as volume ${volumeChangeText} ${volumeChangePercent.toFixed(0)}% ${isUp ? 'after a failed breakout' : 'after a failed breakdown'}.`;

  return (
    <div className="hero-price-strip">
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-name-row">
            <Image src={image} alt={name} width={40} height={40} className="hero-icon" />
            <h1 className="hero-name">
              {name} ({symbol.toUpperCase()})
            </h1>
          </div>
          <div className="hero-price-row">
            <span className="hero-price">{formatCurrency(price)}</span>
            <span className={cn('hero-change', isUp ? 'text-up' : 'text-down')}>
              {isUp ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
              {formatPercentage(Math.abs(priceChangePercentage24h))} (24h)
            </span>
          </div>
          <p className="hero-insight">{yesterdayInsight}</p>
        </div>
        <div className="hero-right">
          <div className="hero-meta">
            <span className="hero-label">Market Mood:</span>
            <span className={cn('hero-mood', isUp ? 'text-up' : 'text-down')}>{marketMood}</span>
          </div>
          {lastUpdated && (
            <div className="hero-meta">
              <span className="hero-label">Last updated:</span>
              <span className="hero-time">{lastUpdated}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroPriceStrip;

