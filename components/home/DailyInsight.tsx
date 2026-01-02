'use client';

const DailyInsight = () => {
  // Mock insight data - in real app, generate from market analysis
  const insight = {
    title: "Bitcoin Consolidation Pattern",
    description: "Bitcoin is consolidating after a 3-day rally. Historical data shows a 62% chance of breakout above $90,000 in the next 7 days.",
    confidence: 62,
    trend: "bullish" as const,
  };

  return (
    <div className="card border-l-4 border-l-[var(--accent)]" style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05), 0 2px 6px rgba(0, 0, 0, 0.03)' }}>
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-lg font-semibold text-[var(--text-primary)]">Daily Insight</h4>
        <span className="px-2 py-1 rounded text-xs font-medium bg-[var(--accent)]/10 text-[var(--accent)]">
          {insight.confidence}% confidence
        </span>
      </div>
      
      <h5 className="text-base font-semibold text-[var(--text-primary)] mb-2">
        {insight.title}
      </h5>
      
      <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">
        {insight.description}
      </p>
      
      <div className="mt-4 flex items-center gap-2">
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          insight.trend === 'bullish' 
            ? 'bg-green-50 text-[var(--green-soft)]' 
            : 'bg-red-50 text-[var(--red-soft)]'
        }`}>
          {insight.trend === 'bullish' ? '↑' : '↓'} {insight.trend}
        </span>
      </div>
    </div>
  );
};

export default DailyInsight;

