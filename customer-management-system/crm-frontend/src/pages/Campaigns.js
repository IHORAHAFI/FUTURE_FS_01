import React, { useState, useCallback } from 'react';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSearch, FaFilter, FaRocket, FaPause, FaCheck } from 'react-icons/fa';
import '../styles/Campaigns.css';

function Campaigns() {
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: 'Summer Sale 2026',
      type: 'email',
      status: 'active',
      startDate: '2026-06-01',
      endDate: '2026-08-31',
      leadsTargeted: 450,
      leadsConverted: 67,
      budget: 5000,
      spend: 3200,
      conversionRate: '14.9%',
      roi: '94.4%',
      description: 'Email campaign targeting summer promotions'
    },
    {
      id: 2,
      name: 'Product Launch Q3',
      type: 'social',
      status: 'active',
      startDate: '2026-07-15',
      endDate: '2026-09-15',
      leadsTargeted: 1200,
      leadsConverted: 156,
      budget: 8000,
      spend: 6400,
      conversionRate: '13.0%',
      roi: '150.0%',
      description: 'Social media campaign for Q3 product launch'
    },
    {
      id: 3,
      name: 'Black Friday 2026',
      type: 'multi-channel',
      status: 'planned',
      startDate: '2026-11-01',
      endDate: '2026-11-30',
      leadsTargeted: 2000,
      leadsConverted: 0,
      budget: 15000,
      spend: 0,
      conversionRate: '0%',
      roi: '0%',
      description: 'Multi-channel campaign for Black Friday sales'
    },
    {
      id: 4,
      name: 'Winter Webinar Series',
      type: 'webinar',
      status: 'paused',
      startDate: '2026-12-01',
      endDate: '2027-02-28',
      leadsTargeted: 600,
      leadsConverted: 89,
      budget: 4000,
      spend: 2100,
      conversionRate: '14.8%',
      roi: '127.6%',
      description: 'Webinar series for winter customer engagement'
    },
    {
      id: 5,
      name: 'Referral Program H2',
      type: 'referral',
      status: 'completed',
      startDate: '2026-07-01',
      endDate: '2026-09-30',
      leadsTargeted: 800,
      leadsConverted: 234,
      budget: 3500,
      spend: 3500,
      conversionRate: '29.3%',
      roi: '467.1%',
      description: 'H2 referral program for existing customers'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [viewCampaign, setViewCampaign] = useState(null);
  const [filteredCampaigns, setFilteredCampaigns] = useState(campaigns);

  const filterCampaigns = useCallback(() => {
    let filtered = campaigns;

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(c => c.status === filterStatus);
    }

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(c => c.type === filterType);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCampaigns(filtered);
  }, [campaigns, searchTerm, filterType, filterStatus]);

  React.useEffect(() => {
    filterCampaigns();
  }, [filterCampaigns]);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'active':
        return 'badge-active';
      case 'planned':
        return 'badge-planned';
      case 'paused':
        return 'badge-paused';
      case 'completed':
        return 'badge-completed';
      default:
        return 'badge-active';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'email':
        return '📧';
      case 'social':
        return '📱';
      case 'webinar':
        return '🎥';
      case 'referral':
        return '👥';
      case 'multi-channel':
        return '🌐';
      default:
        return '📊';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <FaRocket className="status-icon" />;
      case 'paused':
        return <FaPause className="status-icon" />;
      case 'completed':
        return <FaCheck className="status-icon" />;
      default:
        return <FaRocket className="status-icon" />;
    }
  };

  const handleDeleteCampaign = (id) => {
    if (window.confirm('Are you sure you want to delete this campaign?')) {
      setCampaigns(campaigns.filter(c => c.id !== id));
    }
  };

  const handleViewCampaign = (campaign) => {
    setViewCampaign(campaign);
  };

  const handleEditCampaign = (campaign) => {
    setEditingCampaign(campaign);
    setShowForm(true);
  };

  const handleAddCampaign = () => {
    setEditingCampaign(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCampaign(null);
  };

  const handleCloseView = () => {
    setViewCampaign(null);
  };

  const handleSaveCampaign = (formData) => {
    const campaignWithDefaults = {
      leadsConverted: 0,
      spend: 0,
      conversionRate: '0%',
      roi: '0%',
      ...formData
    };

    if (editingCampaign) {
      setCampaigns(campaigns.map(c => c.id === editingCampaign.id ? { ...campaignWithDefaults, id: c.id } : c));
    } else {
      setCampaigns([...campaigns, { ...campaignWithDefaults, id: Math.max(...campaigns.map(c => c.id), 0) + 1 }]);
    }
    handleCloseForm();
  };

  return (
    <div className="campaigns-container">
      <div className="campaigns-header">
        <div className="header-content">
          <h1>📢 Campaigns Management</h1>
          <p className="subtitle">Create, manage, and track marketing campaigns</p>
        </div>
        <button className="btn-primary" onClick={handleAddCampaign}>
          <FaPlus /> Create Campaign
        </button>
      </div>

      {/* Campaign Form Modal */}
      {showForm && (
        <CampaignFormModal
          campaign={editingCampaign}
          onSave={handleSaveCampaign}
          onClose={handleCloseForm}
        />
      )}

      {/* Campaign Details Modal */}
      {viewCampaign && (
        <CampaignDetailsModal
          campaign={viewCampaign}
          onClose={handleCloseView}
          onEdit={() => {
            setEditingCampaign(viewCampaign);
            setShowForm(true);
            handleCloseView();
          }}
        />
      )}

      <div className="campaigns-controls">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search campaigns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-box">
          <FaFilter />
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="email">📧 Email</option>
            <option value="social">📱 Social Media</option>
            <option value="webinar">🎥 Webinar</option>
            <option value="referral">👥 Referral</option>
            <option value="multi-channel">🌐 Multi-Channel</option>
          </select>
        </div>

        <div className="filter-box">
          <FaFilter />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="active">🚀 Active</option>
            <option value="planned">📅 Planned</option>
            <option value="paused">⏸️ Paused</option>
            <option value="completed">✅ Completed</option>
          </select>
        </div>
      </div>

      {/* Campaigns Stats */}
      <div className="campaigns-stats">
        <div className="stat-card">
          <span className="stat-label">Total Campaigns</span>
          <span className="stat-value">{campaigns.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active</span>
          <span className="stat-value">{campaigns.filter(c => c.status === 'active').length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Leads Targeted</span>
          <span className="stat-value">{campaigns.reduce((sum, c) => sum + c.leadsTargeted, 0)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Budget</span>
          <span className="stat-value">FRw{campaigns.reduce((sum, c) => sum + (c.budget ?? 0), 0).toLocaleString()}</span>
        </div>
      </div>

      {/* Campaigns Cards */}
      <div className="campaigns-content">
        {filteredCampaigns.length === 0 ? (
          <div className="no-campaigns">
            <p>No campaigns found</p>
            <button className="btn-secondary" onClick={handleAddCampaign}>
              Create your first campaign
            </button>
          </div>
        ) : (
          <div className="campaigns-grid">
            {filteredCampaigns.map(campaign => (
              <div key={campaign.id} className="campaign-card">
                <div className="campaign-header">
                  <div className="campaign-title">
                    <span className="type-icon">{getTypeIcon(campaign.type)}</span>
                    <div>
                      <h3>{campaign.name}</h3>
                      <p className="campaign-type">{campaign.type}</p>
                    </div>
                  </div>
                  <div className="campaign-status">
                    <span className={`status-badge ${getStatusBadgeClass(campaign.status)}`}>
                      {getStatusIcon(campaign.status)}
                      {campaign.status}
                    </span>
                  </div>
                </div>

                <p className="campaign-description">{campaign.description}</p>

                <div className="campaign-dates">
                  <span>📅 {campaign.startDate} to {campaign.endDate}</span>
                </div>

                <div className="campaign-metrics">
                  <div className="metric">
                    <span className="metric-label">Leads Targeted</span>
                    <span className="metric-value">{campaign.leadsTargeted}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Converted</span>
                    <span className="metric-value">{campaign.leadsConverted}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Conversion Rate</span>
                    <span className="metric-value">{campaign.conversionRate}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">ROI</span>
                    <span className="metric-value">{campaign.roi}</span>
                  </div>
                </div>

                <div className="campaign-budget">
                  <div className="budget-item">
                    <span className="budget-label">Budget</span>
                    <span className="budget-value">FRw{(campaign.budget ?? 0).toLocaleString()}</span>
                  </div>
                  <div className="budget-item">
                    <span className="budget-label">Spent</span>
                    <span className="budget-value spent">FRw{(campaign.spend ?? 0).toLocaleString()}</span>
                  </div>
                  <div className="budget-item">
                    <span className="budget-label">Remaining</span>
                    <span className="budget-value remaining">FRw{(((campaign.budget ?? 0) - (campaign.spend ?? 0))).toLocaleString()}</span>
                  </div>
                </div>

                <div className="campaign-actions">
                  <button className="btn-action btn-view" title="View Details" onClick={() => handleViewCampaign(campaign)}>
                    <FaEye />
                  </button>
                  <button 
                    className="btn-action btn-edit" 
                    title="Edit"
                    onClick={() => handleEditCampaign(campaign)}
                  >
                    <FaEdit />
                  </button>
                  <button 
                    className="btn-action btn-delete" 
                    title="Delete"
                    onClick={() => handleDeleteCampaign(campaign.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Campaign Form Modal Component
function CampaignFormModal({ campaign, onSave, onClose }) {
  const [formData, setFormData] = useState(campaign || {
    name: '',
    type: 'email',
    status: 'planned',
    startDate: '',
    endDate: '',
    leadsTargeted: 0,
    budget: 0,
    spend: 0,
    leadsConverted: 0,
    conversionRate: '0%',
    roi: '0%',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numericKeys = ['leadsTargeted', 'budget', 'spend', 'leadsConverted'];
    setFormData(prev => ({
      ...prev,
      [name]: numericKeys.includes(name) ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="form-overlay">
      <div className="form-modal">
        <div className="form-header">
          <h2>{campaign ? 'Edit Campaign' : 'Create Campaign'}</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="campaign-form">
          <div className="form-row">
            <div className="form-group">
              <label>Campaign Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Summer Sale 2026"
                required
              />
            </div>
            <div className="form-group">
              <label>Campaign Type *</label>
              <select name="type" value={formData.type} onChange={handleChange} required>
                <option value="email">📧 Email</option>
                <option value="social">📱 Social Media</option>
                <option value="webinar">🎥 Webinar</option>
                <option value="referral">👥 Referral</option>
                <option value="multi-channel">🌐 Multi-Channel</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Status *</label>
              <select name="status" value={formData.status} onChange={handleChange} required>
                <option value="planned">📅 Planned</option>
                <option value="active">🚀 Active</option>
                <option value="paused">⏸️ Paused</option>
                <option value="completed">✅ Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Leads Targeted *</label>
              <input
                type="number"
                name="leadsTargeted"
                value={formData.leadsTargeted}
                onChange={handleChange}
                placeholder="500"
                min="0"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>End Date *</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Budget (FRw) *</label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="5000"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Campaign description..."
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {campaign ? 'Update Campaign' : 'Create Campaign'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Campaign Details Modal Component
function CampaignDetailsModal({ campaign, onClose, onEdit }) {
  return (
    <div className="form-overlay">
      <div className="form-modal campaign-details-modal">
        <div className="form-header">
          <h2>Campaign Details</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="campaign-details-content">
          <div className="campaign-details-row">
            <label>Name</label>
            <p>{campaign.name}</p>
          </div>
          <div className="campaign-details-row">
            <label>Type</label>
            <p>{campaign.type}</p>
          </div>
          <div className="campaign-details-row">
            <label>Status</label>
            <p>{campaign.status}</p>
          </div>
          <div className="campaign-details-row">
            <label>Period</label>
            <p>{campaign.startDate} to {campaign.endDate}</p>
          </div>
          <div className="campaign-details-row">
            <label>Leads Targeted</label>
            <p>{campaign.leadsTargeted}</p>
          </div>
          <div className="campaign-details-row">
            <label>Leads Converted</label>
            <p>{campaign.leadsConverted}</p>
          </div>
          <div className="campaign-details-row">
            <label>Conversion Rate</label>
            <p>{campaign.conversionRate}</p>
          </div>
          <div className="campaign-details-row">
            <label>ROI</label>
            <p>{campaign.roi}</p>
          </div>
          <div className="campaign-details-row">
            <label>Budget</label>
            <p>FRw{(campaign.budget ?? 0).toLocaleString()}</p>
          </div>
          <div className="campaign-details-row">
            <label>Spent</label>
            <p>FRw{(campaign.spend ?? 0).toLocaleString()}</p>
          </div>
          <div className="campaign-details-row">
            <label>Remaining</label>
            <p>FRw{(((campaign.budget ?? 0) - (campaign.spend ?? 0))).toLocaleString()}</p>
          </div>
          <div className="campaign-details-row">
            <label>Description</label>
            <p>{campaign.description}</p>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Close
            </button>
            <button type="button" className="btn-primary" onClick={onEdit}>
              Edit Campaign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Campaigns;
