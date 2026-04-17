import React, { useState, useCallback, useEffect } from 'react';
import { api } from '../api';
import { FaPlus, FaEdit, FaTrash, FaPhone, FaEnvelope, FaSearch, FaFilter, FaCamera } from 'react-icons/fa';
import '../styles/Team.css';

function Team() {
  const token = localStorage.getItem('token');
  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Sales Manager',
      email: 'sarah.johnson@crm.com',
      phone: '555-0101',
      department: 'Sales',
      joinDate: '2024-01-15',
      leads: 145,
      revenue: 125000,
      performance: 'excellent',
      image: null,
      status: 'active'
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Sales Executive',
      email: 'mike.chen@crm.com',
      phone: '555-0102',
      department: 'Sales',
      joinDate: '2024-02-20',
      leads: 98,
      revenue: 72000,
      performance: 'good',
      image: null,
      status: 'active'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Customer Success',
      email: 'emily.rodriguez@crm.com',
      phone: '555-0103',
      department: 'Support',
      joinDate: '2024-03-10',
      leads: 0,
      revenue: 0,
      performance: 'excellent',
      image: null,
      status: 'active'
    },
    {
      id: 4,
      name: 'James Wilson',
      role: 'Marketing Specialist',
      email: 'james.wilson@crm.com',
      phone: '555-0104',
      department: 'Marketing',
      joinDate: '2024-01-05',
      leads: 234,
      revenue: 98000,
      performance: 'excellent',
      image: null,
      status: 'active'
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      role: 'Sales Executive',
      email: 'lisa.anderson@crm.com',
      phone: '555-0105',
      department: 'Sales',
      joinDate: '2024-04-01',
      leads: 67,
      revenue: 48000,
      performance: 'good',
      image: null,
      status: 'active'
    },
    {
      id: 6,
      name: 'David Park',
      role: 'Team Lead',
      email: 'david.park@crm.com',
      phone: '555-0106',
      department: 'Sales',
      joinDate: '2023-12-10',
      leads: 156,
      revenue: 140000,
      performance: 'excellent',
      image: null,
      status: 'active'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('all');
  const [filterPerf, setFilterPerf] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [filteredMembers, setFilteredMembers] = useState(teamMembers);
  const [leads, setLeads] = useState([]);

  // Fetch leads from API
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await api.get('/leads', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setLeads(response.data);
      } catch (error) {
        console.log('Could not fetch leads:', error.message);
      }
    };

    if (token) {
      fetchLeads();
    }
  }, [token]);

  // Calculate real stats from leads

  const filterMembers = useCallback(() => {
    let filtered = teamMembers;

    // Filter by department
    if (filterDept !== 'all') {
      filtered = filtered.filter(m => m.department === filterDept);
    }

    // Filter by performance
    if (filterPerf !== 'all') {
      filtered = filtered.filter(m => m.performance === filterPerf);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.role.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredMembers(filtered);
  }, [teamMembers, searchTerm, filterDept, filterPerf]);

  React.useEffect(() => {
    filterMembers();
  }, [filterMembers]);

  const getPerformanceBadgeClass = (perf) => {
    switch (perf) {
      case 'excellent':
        return 'badge-excellent';
      case 'good':
        return 'badge-good';
      case 'average':
        return 'badge-average';
      case 'needs-improvement':
        return 'badge-needs-improvement';
      default:
        return 'badge-good';
    }
  };

  const handleDeleteMember = (id) => {
    if (window.confirm('Are you sure you want to remove this team member?')) {
      setTeamMembers(teamMembers.filter(m => m.id !== id));
    }
  };

  const handleEditMember = (member) => {
    setEditingMember(member);
    setShowForm(true);
  };

  const handleAddMember = () => {
    setEditingMember(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingMember(null);
  };

  const handleSaveMember = (formData) => {
    if (editingMember) {
      setTeamMembers(teamMembers.map(m => m.id === editingMember.id ? { ...formData, id: m.id } : m));
    } else {
      setTeamMembers([...teamMembers, { ...formData, id: Math.max(...teamMembers.map(m => m.id), 0) + 1 }]);
    }
    handleCloseForm();
  };

  const totalLeads = leads.length;
  const totalConversions = leads.filter(lead => lead.status === 'converted').length;
  // Calculate revenue from converted leads (approx FRw500,000 per conversion)
  const totalRevenue = totalConversions * 500000;
  const avgPerformance = teamMembers.filter(m => m.performance === 'excellent').length;

  return (
    <div className="team-container">
      <div className="team-header">
        <div className="header-content">
          <h1>👥 Team Management</h1>
          <p className="subtitle">Manage your team members and track performance</p>
        </div>
        <button className="btn-primary" onClick={handleAddMember}>
          <FaPlus /> Add Team Member
        </button>
      </div>

      {/* Team Form Modal */}
      {showForm && (
        <TeamFormModal
          member={editingMember}
          onSave={handleSaveMember}
          onClose={handleCloseForm}
        />
      )}

      {/* Team Stats */}
      <div className="team-stats">
        <div className="stat-card">
          <span className="stat-label">Team Size</span>
          <span className="stat-value">{teamMembers.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Leads</span>
          <span className="stat-value">{totalLeads}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Team Revenue</span>
          <span className="stat-value">FRw{(totalRevenue / 1000).toFixed(0)}K</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Top Performers</span>
          <span className="stat-value">{avgPerformance}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="team-controls">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search team members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-box">
          <FaFilter />
          <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
            <option value="all">All Departments</option>
            <option value="Sales">Sales</option>
            <option value="Marketing">Marketing</option>
            <option value="Support">Support</option>
          </select>
        </div>

        <div className="filter-box">
          <FaFilter />
          <select value={filterPerf} onChange={(e) => setFilterPerf(e.target.value)}>
            <option value="all">All Performance</option>
            <option value="excellent">⭐ Excellent</option>
            <option value="good">👍 Good</option>
            <option value="average">👌 Average</option>
            <option value="needs-improvement">📈 Needs Improvement</option>
          </select>
        </div>
      </div>

      {/* Team Grid */}
      <div className="team-content">
        {filteredMembers.length === 0 ? (
          <div className="no-members">
            <p>No team members found</p>
            <button className="btn-secondary" onClick={handleAddMember}>
              Add your first team member
            </button>
          </div>
        ) : (
          <div className="team-grid">
            {filteredMembers.map(member => (
              <div key={member.id} className="member-card">
                <div className="member-header">
                  <div className="member-avatar">
                    {member.image ? (
                      <img src={member.image} alt={member.name} className="member-image" />
                    ) : (
                      <div className="avatar-placeholder">{member.name.charAt(0)}</div>
                    )}
                  </div>
                  <div className="member-info">
                    <h3>{member.name}</h3>
                    <p className="member-role">{member.role}</p>
                  </div>
                  <span className={`performance-badge ${getPerformanceBadgeClass(member.performance)}`}>
                    {member.performance === 'excellent' && '⭐'}
                    {member.performance === 'good' && '👍'}
                    {member.performance === 'average' && '👌'}
                    {member.performance === 'needs-improvement' && '📈'}
                    {member.performance}
                  </span>
                </div>

                <div className="member-details">
                  <div className="detail-item">
                    <span className="detail-icon"><FaEnvelope /></span>
                    <span className="detail-text">{member.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon"><FaPhone /></span>
                    <span className="detail-text">{member.phone}</span>
                  </div>
                </div>

                <div className="member-meta">
                  <div className="meta-item">
                    <span className="meta-label">Department</span>
                    <span className="meta-value">{member.department}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Joined</span>
                    <span className="meta-value">{member.joinDate}</span>
                  </div>
                </div>

                <div className="member-metrics">
                  <div className="metric">
                    <span className="metric-label">Leads</span>
                    <span className="metric-value">{member.leads}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Revenue</span>
                    <span className="metric-value">FRw{(member.revenue / 1000).toFixed(0)}K</span>
                  </div>
                </div>

                <div className="member-actions">
                  <button className="btn-action btn-edit" onClick={() => handleEditMember(member)}>
                    <FaEdit /> Edit
                  </button>
                  <button className="btn-action btn-delete" onClick={() => handleDeleteMember(member.id)}>
                    <FaTrash /> Delete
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

// Team Member Form Modal
function TeamFormModal({ member, onSave, onClose }) {
  const [formData, setFormData] = useState(member || {
    name: '',
    role: '',
    email: '',
    phone: '',
    department: 'Sales',
    joinDate: new Date().toISOString().split('T')[0],
    leads: 0,
    revenue: 0,
    performance: 'good',
    image: null,
    status: 'active'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('leads') || name.includes('revenue') ? Number(value) : value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="form-overlay">
      <div className="form-modal">
        <div className="form-header">
          <h2>{member ? 'Edit Team Member' : 'Add Team Member'}</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="team-form">
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., John Doe"
                required
              />
            </div>
            <div className="form-group">
              <label>Role *</label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g., Sales Manager"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@company.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="555-0000"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Department *</label>
              <select name="department" value={formData.department} onChange={handleChange} required>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="Support">Support</option>
                <option value="Management">Management</option>
              </select>
            </div>
            <div className="form-group">
              <label>Join Date *</label>
              <input
                type="date"
                name="joinDate"
                value={formData.joinDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Performance</label>
              <select name="performance" value={formData.performance} onChange={handleChange}>
                <option value="excellent">⭐ Excellent</option>
                <option value="good">👍 Good</option>
                <option value="average">👌 Average</option>
                <option value="needs-improvement">📈 Needs Improvement</option>
              </select>
            </div>
            <div className="form-group">
              <label>Team Member Photo</label>
              <div className="image-upload-section">
                {formData.image && (
                  <img src={formData.image} alt="Preview" className="image-preview" />
                )}
                <label className="file-input-label">
                  <FaCamera /> Choose Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Leads</label>
              <input
                type="number"
                name="leads"
                value={formData.leads}
                onChange={handleChange}
                min="0"
              />
            </div>
            <div className="form-group">
              <label>Revenue (FRw)</label>
              <input
                type="number"
                name="revenue"
                value={formData.revenue}
                onChange={handleChange}
                min="0"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {member ? 'Update Member' : 'Add Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Team;
