interface StarAIInsightProps {
  headline: string;
  bullets: string[];
  confidence: number;
  outlook: 'Bullish' | 'Bearish';
  timeframe?: string;
}

const StarAIInsight = ({ headline, bullets, confidence, outlook, timeframe = 'short-term' }: StarAIInsightProps) => {
  return (
    <div className="star-ai-insight-compact">
      <div className="ai-insight-header">
        <h2 className="ai-insight-title">AI Market Insight</h2>
        <div className="ai-insight-divider"></div>
      </div>
      <h3 className="ai-insight-headline">{headline}</h3>
      <ul className="ai-insight-bullets">
        {bullets.map((bullet, index) => (
          <li key={index}>{bullet}</li>
        ))}
      </ul>
      <div className="ai-insight-footer">
        <div className="ai-insight-outlook">
          <span className="outlook-label">Outlook:</span>
          <span className={outlook === 'Bullish' ? 'outlook-bullish' : 'outlook-bearish'}>
            {outlook} ({timeframe})
          </span>
        </div>
        <div className="ai-insight-confidence">
          <span className="confidence-badge">{confidence}% confidence</span>
        </div>
      </div>
    </div>
  );
};

export default StarAIInsight;

