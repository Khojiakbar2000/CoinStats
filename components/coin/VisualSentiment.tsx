'use client';

import { AlertTriangle, Meh, Smile, TrendingUp } from 'lucide-react';

interface VisualSentimentProps {
  sentiment: number; // 0-100 scale
}

const VisualSentiment = ({ sentiment }: VisualSentimentProps) => {
  const getIcon = (value: number) => {
    if (value < 25) return <AlertTriangle size={18} className="text-red-500" />;
    if (value < 50) return <Meh size={18} className="text-yellow-500" />;
    if (value < 75) return <Smile size={18} className="text-green-500" />;
    return <TrendingUp size={18} className="text-green-600" />;
  };

  const getPosition = (value: number) => {
    return `${value}%`;
  };

  return (
    <div className="visual-sentiment">
      <h3 className="sentiment-title">Market Sentiment</h3>
      <div className="sentiment-scale">
        <div className="sentiment-labels">
          <span className="sentiment-label-start">Fear</span>
          <span className="sentiment-label-end">Greed</span>
        </div>
        <div className="sentiment-track">
          <div className="sentiment-indicator" style={{ left: getPosition(sentiment) }}>
            <div className="sentiment-icon">{getIcon(sentiment)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualSentiment;


