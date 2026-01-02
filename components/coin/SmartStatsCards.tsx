interface StatItem {
  label: string;
  value: string;
}

interface SmartStatsCardsProps {
  stats: StatItem[];
}

const SmartStatsCards = ({ stats }: SmartStatsCardsProps) => {
  return (
    <div className="smart-stats-cards">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <span className="stat-label">{stat.label}</span>
          <span className="stat-value">{stat.value}</span>
        </div>
      ))}
    </div>
  );
};

export default SmartStatsCards;


