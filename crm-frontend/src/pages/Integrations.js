import React, { useState, useCallback } from 'react';
import { FaPlug, FaToggleOn, FaToggleOff, FaCog, FaTrash, FaPlus, FaCheck, FaTimes, FaSearch, FaKey, FaSync, FaExclamationTriangle, FaClock } from 'react-icons/fa';
import '../styles/Integrations.css';

function Integrations() {
  const [integrations, setIntegrations] = useState([
    {
      id: 1,
      name: 'Gmail Integration',
      category: 'Email',
      description: 'Connect Gmail to sync emails and manage customer communications',
      status: 'connected',
      enabled: true,
      icon: '📧',
      lastSync: '2 minutes ago',
      syncFrequency: 'Real-time',
      apiKey: 'gm_xxxxxxxxxxxx',
      features: ['Email Sync', 'Thread Tracking', 'Attachment Storage']
    },
    {
      id: 2,
      name: 'Slack Integration',
      category: 'Communication',
      description: 'Send CRM notifications and alerts directly to Slack channels',
      status: 'connected',
      enabled: true,
      icon: '💬',
      lastSync: '5 minutes ago',
      syncFrequency: 'Event-based',
      apiKey: 'slack_xxxxxxxxxxx',
      features: ['Lead Notifications', 'Deal Alerts', 'Team Updates']
    },
    {
      id: 3,
      name: 'Webhooks',
      category: 'Custom',
      description: 'Send custom events and data to external systems via webhooks',
      status: 'connected',
      enabled: true,
      icon: '🔗',
      lastSync: '30 seconds ago',
      syncFrequency: 'Real-time',
      apiKey: 'webhook_xxxxxxxxxx',
      features: ['Custom Events', 'Lead Updates', 'Deal Changes']
    },
    {
      id: 4,
      name: 'Salesforce',
      category: 'CRM',
      description: 'Synchronize leads and deals with Salesforce',
      status: 'disconnected',
      enabled: false,
      icon: '☁️',
      lastSync: 'Never',
      syncFrequency: 'Hourly',
      apiKey: null,
      features: ['Lead Sync', 'Deal Tracking', 'User Mapping']
    },
    {
      id: 5,
      name: 'Microsoft Teams',
      category: 'Communication',
      description: 'Integrate with Microsoft Teams for team collaboration',
      status: 'error',
      enabled: false,
      icon: '🎯',
      lastSync: '2 hours ago - Failed',
      syncFrequency: 'Real-time',
      apiKey: 'teams_xxxxxxxxxxx',
      features: ['Team Notifications', 'Lead Assignments', 'Updates']
    },
    {
      id: 6,
      name: 'Stripe Payments',
      category: 'Payment',
      description: 'Process payments and manage transactions through Stripe',
      status: 'disconnected',
      enabled: false,
      icon: '💳',
      lastSync: 'Never',
      syncFrequency: 'Real-time',
      apiKey: null,
      features: ['Payment Processing', 'Invoice Generation', 'Transaction History']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedIntegration, setSelectedIntegration] = useState(null);
  const [showApiModal, setShowApiModal] = useState(false);

  // Filter integrations
  const filteredIntegrations = useCallback(() => {
    return integrations.filter(integration => {
      const matchSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = categoryFilter === 'all' || integration.category === categoryFilter;
      return matchSearch && matchCategory;
    });
  }, [integrations, searchTerm, categoryFilter]);

  // Get unique categories
  const categories = ['all', ...new Set(integrations.map(i => i.category))];

  // Toggle integration
  const handleToggle = (id) => {
    setIntegrations(integrations.map(integration => 
      integration.id === id 
        ? { ...integration, enabled: !integration.enabled }
        : integration
    ));
  };

  // Delete integration
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to disconnect this integration?')) {
      setIntegrations(integrations.map(integration =>
        integration.id === id
          ? { ...integration, status: 'disconnected', enabled: false, apiKey: null }
          : integration
      ));
    }
  };

  // Retry failed integration
  const handleRetry = (id) => {
    setIntegrations(integrations.map(integration =>
      integration.id === id
        ? { ...integration, status: 'connected', lastSync: 'Just now' }
        : integration
    ));
  };

  // Open integration setup
  const handleSetup = (integration) => {
    setSelectedIntegration(integration);
    setShowModal(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedIntegration(null);
  };

  // Save integration (mock)
  const handleSaveIntegration = (e) => {
    e.preventDefault();
    const apiKey = `${selectedIntegration.name.toLowerCase().replace(/\s/g, '_')}_${Math.random().toString(36).substr(2, 10)}`;
    setIntegrations(integrations.map(integration =>
      integration.id === selectedIntegration.id
        ? { ...integration, status: 'connected', enabled: true, apiKey, lastSync: 'Just now' }
        : integration
    ));
    handleCloseModal();
  };

  // Stats
  const stats = {
    total: integrations.length,
    connected: integrations.filter(i => i.status === 'connected').length,
    active: integrations.filter(i => i.enabled).length,
    errors: integrations.filter(i => i.status === 'error').length
  };

  return (
    <div className="integrations-container">
      <div className="integrations-header">
        <div className="header-content">
          <h1>Integrations</h1>
          <p className="subtitle">Connect external tools and services to VividCRM</p>
        </div>
        <button className="btn-primary" onClick={() => handleSetup(null)}>
          <FaPlus /> Add Integration
        </button>
      </div>

      {/* Stats Bar */}
      <div className="integration-stats">
        <div className="stat-card">
          <span className="stat-label">Total Integrations</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Connected</span>
          <span className="stat-value">{stats.connected}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active</span>
          <span className="stat-value">{stats.active}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Issues</span>
          <span className="stat-value error">{stats.errors}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="integration-controls">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search integrations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-box">
          <FaCog />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="integrations-grid">
        {filteredIntegrations().map(integration => (
          <div key={integration.id} className="integration-card">
            <div className="integration-header">
              <div className="integration-icon">{integration.icon}</div>
              <div className="integration-title">
                <h3>{integration.name}</h3>
                <span className="integration-category">{integration.category}</span>
              </div>
              <div className={`status-badge status-${integration.status}`}>
                {integration.status === 'connected' && <FaCheck />}
                {integration.status === 'error' && <FaExclamationTriangle />}
                {integration.status === 'disconnected' && <FaTimes />}
                <span>{integration.status}</span>
              </div>
            </div>

            <p className="integration-description">{integration.description}</p>

            {/* Features */}
            <div className="features-list">
              {integration.features.map((feature, idx) => (
                <span key={idx} className="feature-tag">{feature}</span>
              ))}
            </div>

            {/* Integration Details */}
            <div className="integration-details">
              <div className="detail-item">
                <span className="detail-label">
                  <FaClock /> Last Sync
                </span>
                <span className="detail-value">{integration.lastSync}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">
                  <FaSync /> Frequency
                </span>
                <span className="detail-value">{integration.syncFrequency}</span>
              </div>
            </div>

            {/* Status-specific Actions */}
            {integration.status === 'error' && (
              <div className="error-section">
                <p className="error-message">Connection failed. Please check your credentials and try again.</p>
                <button className="btn-action btn-retry" onClick={() => handleRetry(integration.id)}>
                  <FaSync /> Retry Connection
                </button>
              </div>
            )}

            {/* Toggle and Controls */}
            <div className="integration-actions">
              <button 
                className={`btn-toggle ${integration.enabled ? 'enabled' : 'disabled'}`}
                onClick={() => handleToggle(integration.id)}
              >
                {integration.enabled ? <FaToggleOn /> : <FaToggleOff />}
                <span>{integration.enabled ? 'Enabled' : 'Disabled'}</span>
              </button>
              
              <button 
                className="btn-action btn-config"
                onClick={() => handleSetup(integration)}
              >
                <FaCog /> Configure
              </button>
              
              {integration.status === 'connected' && (
                <button 
                  className="btn-action btn-api"
                  onClick={() => {
                    setSelectedIntegration(integration);
                    setShowApiModal(true);
                  }}
                >
                  <FaKey /> API Key
                </button>
              )}
              
              <button 
                className="btn-action btn-delete"
                onClick={() => handleDelete(integration.id)}
              >
                <FaTrash /> Disconnect
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredIntegrations().length === 0 && (
        <div className="no-integrations">
          <FaPlug className="no-integrations-icon" />
          <p>No integrations found</p>
          <button className="btn-secondary" onClick={() => {
            setSearchTerm('');
            setCategoryFilter('all');
          }}>
            Clear Filters
          </button>
        </div>
      )}

      {/* Setup Modal */}
      {showModal && (
        <div className="form-overlay" onClick={handleCloseModal}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="form-header">
              <h2>{selectedIntegration ? `Setup ${selectedIntegration.name}` : 'Add New Integration'}</h2>
              <button className="btn-close" onClick={handleCloseModal}>✕</button>
            </div>

            {selectedIntegration ? (
              <div className="setup-wizard">
                <div className="wizard-section">
                  <h3>Integration Details</h3>
                  <p>{selectedIntegration.description}</p>
                </div>

                <div className="wizard-section">
                  <h3>Features Included</h3>
                  <ul className="features-checklist">
                    {selectedIntegration.features.map((feature, idx) => (
                      <li key={idx}>
                        <FaCheck className="check-icon" /> {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <form onSubmit={handleSaveIntegration}>
                  <div className="wizard-section">
                    <h3>Authentication</h3>
                    <div className="form-group">
                      <label>API Key / Authentication Token</label>
                      <input 
                        type="password" 
                        placeholder="Paste your API key here"
                        defaultValue={selectedIntegration.apiKey || ''}
                        required
                      />
                    </div>
                    <p className="form-hint">
                      Don't have credentials? <button style={{background: 'none', border: 'none', color: '#00d4ff', cursor: 'pointer', padding: 0, textDecoration: 'underline', fontSize: 'inherit'}} onClick={(e) => {e.preventDefault(); alert('Visit ' + selectedIntegration.name + ' settings to generate API credentials');}}>Learn how to get your API key</button>
                    </p>
                  </div>

                  <div className="wizard-section">
                    <h3>Configuration</h3>
                    <div className="form-group">
                      <label>
                        <input type="checkbox" defaultChecked /> Auto-sync enabled
                      </label>
                    </div>
                    <div className="form-group">
                      <label>
                        <input type="checkbox" defaultChecked /> Receive notifications
                      </label>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      <FaCheck /> Save Integration
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="integration-picker">
                <p>Select an integration to add:</p>
                <div className="picker-grid">
                  {integrations.filter(i => i.status === 'disconnected').map(integration => (
                    <button
                      key={integration.id}
                      className="picker-option"
                      onClick={() => {
                        setSelectedIntegration(integration);
                      }}
                    >
                      <div className="picker-icon">{integration.icon}</div>
                      <div className="picker-name">{integration.name}</div>
                      <div className="picker-category">{integration.category}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* API Key Modal */}
      {showApiModal && selectedIntegration && (
        <div className="form-overlay" onClick={() => setShowApiModal(false)}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="form-header">
              <h2>API Key - {selectedIntegration.name}</h2>
              <button className="btn-close" onClick={() => setShowApiModal(false)}>✕</button>
            </div>

            <div className="api-content">
              <div className="api-key-display">
                <label>Your API Key</label>
                <div className="api-key-box">
                  <code>{selectedIntegration.apiKey}</code>
                  <button 
                    className="btn-copy"
                    onClick={() => {
                      navigator.clipboard.writeText(selectedIntegration.apiKey);
                      alert('API Key copied to clipboard!');
                    }}
                  >
                    Copy
                  </button>
                </div>
                <p className="api-hint">
                  Keep this key secret! Never share it publicly.
                </p>
              </div>

              <div className="api-docs">
                <h4>Documentation Links</h4>
                <ul>
                  <li><button style={{background: 'none', border: 'none', color: '#00d4ff', cursor: 'pointer', padding: 0, textDecoration: 'underline', fontSize: 'inherit'}} onClick={(e) => {e.preventDefault(); alert('Opening ' + selectedIntegration.name + ' documentation');}}>API Documentation</button></li>
                  <li><button style={{background: 'none', border: 'none', color: '#00d4ff', cursor: 'pointer', padding: 0, textDecoration: 'underline', fontSize: 'inherit'}} onClick={(e) => {e.preventDefault(); alert('Opening ' + selectedIntegration.name + ' support');}}>Support & Help</button></li>
                  <li><button style={{background: 'none', border: 'none', color: '#00d4ff', cursor: 'pointer', padding: 0, textDecoration: 'underline', fontSize: 'inherit'}} onClick={(e) => {e.preventDefault(); alert('Opening webhook guide');}}>Webhook Guide</button></li>
                </ul>
              </div>

              <div className="form-actions">
                <button className="btn-secondary" onClick={() => setShowApiModal(false)}>
                  Close
                </button>
                <button className="btn-primary" onClick={() => {
                  setIntegrations(integrations.map(i => 
                    i.id === selectedIntegration.id 
                      ? {...i, apiKey: `${i.name.toLowerCase().replace(/\s/g, '_')}_${Math.random().toString(36).substr(2, 10)}`}
                      : i
                  ));
                  alert('New API key generated!');
                }}>
                  Regenerate Key
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Integrations;
