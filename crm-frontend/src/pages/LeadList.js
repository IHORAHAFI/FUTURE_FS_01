import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../api';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSearch, FaFilter } from 'react-icons/fa';
import '../styles/LeadList.css';

function LeadList({ token, onSelectLead, onEditLead, onAddNew, refreshLeads }) {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/leads', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLeads(response.data);
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const filterLeads = useCallback(() => {
    let filtered = leads;

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(lead => lead.status === filterStatus);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(lead =>
        lead.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.source?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredLeads(filtered);
  }, [leads, searchTerm, filterStatus]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads, refreshLeads]);

  useEffect(() => {
    filterLeads();
  }, [filterLeads]);

  const deleteLead = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await api.delete(`/leads/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLeads(leads.filter(lead => lead._id !== id));
      } catch (error) {
        console.error('Error deleting lead:', error);
        alert('Failed to delete lead');
      }
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'new':
        return 'badge-new';
      case 'contacted':
        return 'badge-contacted';
      case 'converted':
        return 'badge-converted';
      default:
        return 'badge-new';
    }
  };

  if (loading) {
    return <div className="lead-list-loading">Loading leads...</div>;
  }

  return (
    <div className="lead-list-container">
      <div className="lead-list-header">
        <div className="header-left">
          <h2>Lead Management</h2>
          <p>{filteredLeads.length} leads</p>
        </div>
        <button className="btn-primary" onClick={onAddNew}>
          <FaPlus /> Add New Lead
        </button>
      </div>

      <div className="lead-list-controls">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by name, email, or source..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-box">
          <FaFilter />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>
          </select>
        </div>
      </div>

      <div className="lead-list-content">
        {filteredLeads.length === 0 ? (
          <div className="no-leads">
            <p>No leads found</p>
            <button className="btn-secondary" onClick={onAddNew}>
              Create your first lead
            </button>
          </div>
        ) : (
          <div className="lead-cards">
            {filteredLeads.map(lead => (
              <div key={lead._id} className="lead-card">
                <div className="lead-card-header">
                  <div>
                    <h3>{lead.name}</h3>
                    <p className="lead-email">{lead.email}</p>
                  </div>
                  <span className={`status-badge ${getStatusBadgeClass(lead.status)}`}>
                    {lead.status}
                  </span>
                </div>

                <div className="lead-card-body">
                  <div className="lead-info">
                    <span className="info-label">Source:</span>
                    <span className="info-value">{lead.source || 'N/A'}</span>
                  </div>
                  <div className="lead-info">
                    <span className="info-label">Created:</span>
                    <span className="info-value">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {lead.notes && lead.notes.length > 0 && (
                    <div className="lead-info">
                      <span className="info-label">Notes:</span>
                      <span className="info-value">
                        {lead.notes.length} note{lead.notes.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  )}
                </div>

                <div className="lead-card-actions">
                  <button
                    className="btn-action btn-view"
                    title="View Details"
                    onClick={() => onSelectLead(lead._id)}
                  >
                    <FaEye />
                  </button>
                  <button
                    className="btn-action btn-edit"
                    title="Edit"
                    onClick={() => onEditLead(lead)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn-action btn-delete"
                    title="Delete"
                    onClick={() => deleteLead(lead._id)}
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

export default LeadList;
