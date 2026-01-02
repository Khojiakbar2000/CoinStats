'use client';

const MarketSentiment = () => {
  // Mock sentiment data - in real app, fetch from API
  const sentiment = 65; // 0-100 scale
  const sentimentLabel = sentiment > 50 ? 'Greed' : 'Fear';
  const sentimentColor = sentiment > 50 ? 'bg-[var(--green-soft)]' : 'bg-[var(--red-soft)]';

  return (
    <div className="market-sentiment-flat">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wide">Market Sentiment</h4>
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          sentiment > 50 ? 'bg-green-50 text-[var(--green-soft)]' : 'bg-red-50 text-[var(--red-soft)]'
        }`}>
          {sentimentLabel}
        </span>
      </div>
      
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs text-[var(--text-secondary)] font-medium">Fear</span>
        <div className="flex-1 h-2 bg-[var(--bg-muted)] rounded-full overflow-hidden">
          <div 
            className={`h-full ${sentimentColor} transition-all duration-500`}
            style={{ width: `${sentiment}%` }}
          />
        </div>
        <span className="text-xs text-[var(--text-secondary)] font-medium">Greed</span>
      </div>
      
      <p className="text-xs text-[var(--text-muted)]">
        {sentiment}/100
      </p>
    </div>
  );
};

export default MarketSentiment;

