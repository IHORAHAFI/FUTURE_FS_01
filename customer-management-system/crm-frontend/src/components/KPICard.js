import React from 'react';
import '../styles/KPICard.css';

function KPICard({ title, value, icon: Icon, trend, trendValue, bgClass }) {
  return (
    <div className={`kpi-card ${bgClass}`}>
      <div className="kpi-header">
        <h3 className="kpi-title">{title}</h3>
        {Icon && <Icon className="kpi-icon" />}
      </div>

      <div className="kpi-content">
        <p className="kpi-value">{value}</p>
        {trend && (
          <div className={`kpi-trend ${trend === 'up' ? 'positive' : 'negative'}`}>
            <span className="trend-icon">{trend === 'up' ? '↑' : '↓'}</span>
            <span className="trend-text">{trendValue}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default KPICard;
