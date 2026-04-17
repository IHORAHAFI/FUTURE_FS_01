import React from 'react';
import { FaLightbulb } from 'react-icons/fa';
import '../styles/Panels.css';

function ActivitiesPanel() {
  const activities = [
    { id: 1, type: 'Customers', count: 24, icon: '👥' },
    { id: 2, type: 'Niepart', count: 24, icon: '📊' },
    { id: 3, type: 'Soc', count: '1%', icon: '📱' },
  ];

  return (
    <div className="activities-panel">
      <div className="panel-header">
        <h4>Activities</h4>
        <span className="recent-label">Recent</span>
      </div>
      <div className="activities-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <span className="activity-icon">{activity.icon}</span>
            <div className="activity-info">
              <p className="activity-name">{activity.type}</p>
              <p className="activity-value">{activity.count}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIRecommendations() {
  return (
    <div className="ai-recommendations">
      <div className="recommendation-header">
        <h4>AI Powered Recommendations</h4>
        <select className="recommendation-select">
          <option>Doooganfor</option>
        </select>
      </div>
      <div className="recommendation-content">
        <FaLightbulb className="ai-icon" />
        <p className="recommendation-text">
          AI-powered insights to help you make better business decisions
        </p>
      </div>
    </div>
  );
}

export { ActivitiesPanel, AIRecommendations };
