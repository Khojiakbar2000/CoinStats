interface AIInsightProps {
  headline: string;
  bullets: string[];
  confidence?: number;
  trend?: 'bullish' | 'bearish';
}

const AIInsight = ({ headline, bullets, confidence = 62, trend = 'bullish' }: AIInsightProps) => {
  return (
    <div className="ai-insight">
      <div className="insight-header">
        <h3 className="insight-title">AI Insight</h3>
        {confidence && (
          <span className="insight-confidence">{confidence}% confidence</span>
        )}
      </div>
      <h4 className="insight-headline">{headline}</h4>
      <ul className="insight-bullets">
        {bullets.map((bullet, index) => (
          <li key={index}>{bullet}</li>
        ))}
      </ul>
      {trend && (
        <div className={`insight-trend trend-${trend}`}>
          {trend === 'bullish' ? '↑' : '↓'} {trend}
        </div>
      )}
    </div>
  );
};

export default AIInsight;


