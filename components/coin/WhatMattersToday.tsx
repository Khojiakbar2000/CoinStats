interface WhatMattersTodayProps {
  items: string[];
}

const WhatMattersToday = ({ items }: WhatMattersTodayProps) => {
  return (
    <div className="what-matters-today">
      <h3 className="matters-title">What matters today</h3>
      <ul className="matters-list">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default WhatMattersToday;


