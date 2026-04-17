import React, { useState, useEffect } from 'react';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Registration from './pages/Registration';
import LeadList from './pages/LeadList';
import LeadForm from './pages/LeadForm';
import LeadDetails from './pages/LeadDetails';
import Analytics from './pages/Analytics';
import Campaigns from './pages/Campaigns';
import Team from './pages/Team';
import Pipeline from './pages/Pipeline';
import Integrations from './pages/Integrations';
import './styles/globals.css';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [selectedLeadForEdit, setSelectedLeadForEdit] = useState(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [refreshLeads, setRefreshLeads] = useState(0);
  // Registration is ALWAYS shown first when no token, unless user has registered
  const [showRegistration, setShowRegistration] = useState(!token);

  useEffect(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      // Only allow switching back to registration if not logged in
      if (!token) {
        setShowRegistration(window.location.hash === '#register' || !window.location.hash);
      }
    };
    // Call handler immediately on setup to handle initial hash
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [token]);

  const handleLoginSuccess = (newToken, user) => {
    setToken(newToken);
    setUsername(user);
    setActiveSection('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setToken(null);
    setUsername('');
    setActiveSection('dashboard');
  };

  const handleSelectLead = (leadId) => {
    setSelectedLeadId(leadId);
    setActiveSection('lead-details');
  };

  const handleEditLead = (lead) => {
    setSelectedLeadForEdit(lead);
    setShowLeadForm(true);
  };

  const handleAddNewLead = () => {
    setSelectedLeadForEdit(null);
    setShowLeadForm(true);
  };

  const handleFormClose = () => {
    setShowLeadForm(false);
    setSelectedLeadForEdit(null);
  };

  const handleFormSuccess = () => {
    setShowLeadForm(false);
    setSelectedLeadForEdit(null);
    setRefreshLeads(prev => prev + 1);
  };

  const handleBackToLeadList = () => {
    setSelectedLeadId(null);
    setActiveSection('leads');
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Loading Damasce CRM...</p>
      </div>
    );
  }

  if (!token) {
    if (showRegistration) {
      return (
        <Registration 
          onRegistrationSuccess={() => {
            // After successful registration, show login page
            setShowRegistration(false);
            window.location.hash = '#login';
          }}
          onSwitchToLogin={() => {
            // User clicked "Back to Login" link - but this is removed in Registration page for this flow
            setShowRegistration(false);
            window.location.hash = '#login';
          }}
        />
      );
    }
    // Show Login page (user must have registered first)
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
      case 'dashboard2':
        return <Dashboard />;
      case 'leads':
        return (
          <>
            <LeadList
              token={token}
              onSelectLead={handleSelectLead}
              onEditLead={handleEditLead}
              onAddNew={handleAddNewLead}
              refreshLeads={refreshLeads}
            />
            {showLeadForm && (
              <LeadForm
                token={token}
                lead={selectedLeadForEdit}
                onClose={handleFormClose}
                onSuccess={handleFormSuccess}
              />
            )}
          </>
        );
      case 'lead-details':
        return (
          <LeadDetails
            token={token}
            leadId={selectedLeadId}
            onBack={handleBackToLeadList}
            onEdit={handleEditLead}
          />
        );
      case 'pipeline':
        return <Pipeline />;
      case 'analytics':
        return <Analytics />;
      case 'campaigns':
        return <Campaigns />;
      case 'team':
        return <Team />;
      case 'integrations':
        return <Integrations />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <MainLayout
      activeSection={activeSection}
      setActiveSection={setActiveSection}
      onLogout={handleLogout}
      user={username}
    >
      {renderContent()}
    </MainLayout>
  );
}

export default App;
