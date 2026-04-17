import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { FaArrowLeft, FaEdit, FaTrash } from 'react-icons/fa';
import NotesFollowups from '../components/NotesFollowups';
import '../styles/LeadDetails.css';

function LeadDetails({ token, leadId, onBack, onEdit }) {
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLeadDetails();
  }, [leadId, token]);

  const fetchLeadDetails = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/leads/${leadId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLead(response.data);
    } catch (err) {
      setError('Failed to load lead details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteLead = async () => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await api.delete(`/leads/${leadId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        onBack();
      } catch (error) {
        setError('Failed to delete lead');
      }
    }
  };

  const updateStatus = async (newStatus) => {
    try {
      await api.patch(
        `/leads/${leadId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLead(prev => ({ ...prev, status: newStatus }));
    } catch (error) {
      setError('Failed to update status');
    }
  };

  if (loading) {
    return <div className="lead-details-loading">Loading lead details...</div>;
  }

  if (error) {
    return <div className="lead-details-error">{error}</div>;
  }

  if (!lead) {
    return <div className="lead-details-error">Lead not found</div>;
  }

  return (
    <div className="lead-details-container">
      <button className="btn-back" onClick={onBack}>
        <FaArrowLeft /> Back to Leads
      </button>

      <div className="details-header">
        <div className="header-content">
          <h1>{lead.name}</h1>
          <p className="lead-email">{lead.email}</p>
          <div className="header-meta">
            <span className={`status-badge status-${lead.status}`}>
              {lead.status}
            </span>
            <span className="source-badge">{lead.source}</span>
          </div>
        </div>

        <div className="header-actions">
          <button className="btn-action btn-edit" onClick={() => onEdit(lead)}>
            <FaEdit /> Edit
          </button>
          <button className="btn-action btn-delete" onClick={deleteLead}>
            <FaTrash /> Delete
          </button>
        </div>
      </div>

      <div className="details-grid">
        <div className="details-section">
          <h3>Lead Information</h3>
          <div className="info-group">
            <div className="info-row">
              <span className="info-label">Name:</span>
              <span className="info-value">{lead.name}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Email:</span>
              <span className="info-value">{lead.email}</span>
            </div>
            {lead.phone && (
              <div className="info-row">
                <span className="info-label">Phone:</span>
                <span className="info-value">{lead.phone}</span>
              </div>
            )}
            {lead.location && (
              <div className="info-row">
                <span className="info-label">Location:</span>
                <span className="info-value">{lead.location}</span>
              </div>
            )}
            {lead.company && (
              <div className="info-row">
                <span className="info-label">Company:</span>
                <span className="info-value">{lead.company}</span>
              </div>
            )}
            <div className="info-row">
              <span className="info-label">Source:</span>
              <span className="info-value">{lead.source}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Created:</span>
              <span className="info-value">
                {new Date(lead.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        <div className="details-section">
          <h3>Status Management</h3>
          <div className="status-controls">
            <div className="status-option">
              <input
                type="radio"
                id="status-new"
                name="status"
                value="new"
                checked={lead.status === 'new'}
                onChange={() => updateStatus('new')}
              />
              <label htmlFor="status-new">New</label>
            </div>
            <div className="status-option">
              <input
                type="radio"
                id="status-contacted"
                name="status"
                value="contacted"
                checked={lead.status === 'contacted'}
                onChange={() => updateStatus('contacted')}
              />
              <label htmlFor="status-contacted">Contacted</label>
            </div>
            <div className="status-option">
              <input
                type="radio"
                id="status-converted"
                name="status"
                value="converted"
                checked={lead.status === 'converted'}
                onChange={() => updateStatus('converted')}
              />
              <label htmlFor="status-converted">Converted</label>
            </div>
          </div>
        </div>
      </div>

      {lead.notes && typeof lead.notes === 'string' && (
        <div className="details-section">
          <h3>Notes</h3>
          <p className="lead-notes">{lead.notes}</p>
        </div>
      )}

      <NotesFollowups token={token} leadId={leadId} onRefresh={fetchLeadDetails} />
    </div>
  );
}

export default LeadDetails;
