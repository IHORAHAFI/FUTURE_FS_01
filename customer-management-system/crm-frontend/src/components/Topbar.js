import React from 'react';
import { FaBell, FaSearch, FaUserCircle, FaCog } from 'react-icons/fa';
import '../styles/Topbar.css';

function Topbar({ user = 'Admin User' }) {
  return (
    <div className="topbar">
      <div className="search-box">
        <FaSearch className="search-icon" />
        <input 
          type="text" 
          placeholder="Search" 
          className="search-input"
        />
      </div>

      <div className="topbar-actions">
        <button className="icon-btn notification-btn">
          <FaBell className="icon" />
          <span className="badge">1</span>
        </button>
        
        <button className="icon-btn settings-btn">
          <FaCog className="icon" />
        </button>

        <div className="user-profile">
          <FaUserCircle className="profile-icon" />
          <span className="user-name">{user}</span>
          <div className="status-dot online"></div>
        </div>
      </div>
    </div>
  );
}

export default Topbar;
