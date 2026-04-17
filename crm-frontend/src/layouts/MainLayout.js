import React from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import '../styles/MainLayout.css';

function MainLayout({ children, activeSection, setActiveSection, onLogout, user }) {
  return (
    <div className="main-layout">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        onLogout={onLogout}
      />
      <div className="layout-content">
        <Topbar user={user} />
        <div className="main-content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
