'use client';

import { formatCurrency, formatPercentage } from '@/lib/utils';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeroInsightHeaderProps {
  name: string;
  priceChange24h: number;
  priceChangePercentage24h: number;
  volumeChange24h?: number;
  marketMood: 'Bullish' | 'Slightly Bullish' | 'Neutral' | 'Slightly Bearish' | 'Bearish';
  insight: string;
  confidence: number;
}

const HeroInsightHeader = ({
  name,
  priceChange24h,
  priceChangePercentage24h,
  volumeChange24h,
  marketMood,
  insight,
  confidence,
}: HeroInsightHeaderProps) => {
  const isUp = priceChangePercentage24h > 0;
  const arrow = isUp ? '↑' : '↓';

  return (
    <div className="hero-insight-header">
      <div className="hero-insight-content">
        <h1 className="hero-insight-title">
          {name} is {isUp ? 'under short-term pressure' : 'showing strength'}
        </h1>
        <div className="hero-insight-meta">
          <span className={cn('hero-insight-change', isUp ? 'text-up' : 'text-down')}>
            {arrow} {formatPercentage(Math.abs(priceChangePercentage24h))} today
          </span>
          <span className="hero-insight-separator">·</span>
          <span className="hero-insight-mood">{marketMood}</span>
        </div>
        <p className="hero-insight-text">{insight}</p>
        <div className="hero-insight-confidence">
          <span className="confidence-badge">{confidence}% {isUp ? 'breakout' : 'recovery'} confidence</span>
        </div>
      </div>
    </div>
  );
};

export default HeroInsightHeader;


