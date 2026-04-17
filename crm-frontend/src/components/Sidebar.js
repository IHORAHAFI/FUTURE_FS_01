import React from 'react';
import { 
  FaChartBar, FaUsers, FaChartLine, FaClipboard, 
  FaUsers as FaTeam, FaCogs, FaCubes, FaSignOutAlt 
} from 'react-icons/fa';
import '../styles/Sidebar.css';

function Sidebar({ activeSection, setActiveSection, onLogout }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FaChartBar },
    { id: 'dashboard2', label: 'Dashboard', icon: FaChartBar },
    { id: 'leads', label: 'Leads', icon: FaUsers },
    { id: 'pipeline', label: 'Pipeline', icon: FaChartLine },
    { id: 'analytics', label: 'Analytics', icon: FaClipboard },
    { id: 'campaigns', label: 'Campaigns', icon: FaCubes },
    { id: 'team', label: 'Team', icon: FaTeam },
    { id: 'integrations', label: 'Integrations', icon: FaCogs },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-text">✓ Damasce CRM</span>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`menu-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setActiveSection(item.id)}
          >
            <item.icon className="menu-icon" />
            <span className="menu-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="menu-item logout-btn" onClick={onLogout}>
          <FaSignOutAlt className="menu-icon" />
          <span className="menu-label">Logout</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
