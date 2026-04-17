import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { api } from '../api';
import { FaPlus, FaArrowRight, FaChartLine, FaPercent, FaGripHorizontal } from 'react-icons/fa';
import '../styles/Pipeline.css';

function Pipeline() {
  const token = localStorage.getItem('token');
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [draggedLead, setDraggedLead] = useState(null);

  const stages = useMemo(() => [
    { id: 'new', label: 'New', color: '#64748b', icon: '🆕' },
    { id: 'contacted', label: 'Contacted', color: '#3b82f6', icon: '📞' },
    { id: 'interested', label: 'Interested', color: '#8b5cf6', icon: '👀' },
    { id: 'proposal', label: 'Proposal', color: '#f59e0b', icon: '📄' },
    { id: 'negotiation', label: 'Negotiation', color: '#ef4444', icon: '💼' },
    { id: 'converted', label: 'Won', color: '#22c55e', icon: '✅' }
  ], []);

  // Fetch leads
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await api.get('/leads', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLeads(response.data);
      } catch (error) {
        console.log('Could not fetch leads:', error.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchLeads();
    }
  }, [token]);

  // Group leads by stage
  const getLeadsByStage = useCallback((stage) => {
    return leads.filter(lead => lead.status === stage);
  }, [leads]);

  // Calculate stage metrics
  const calculateMetrics = useCallback(() => {
    const metrics = {};
    stages.forEach(stage => {
      const stageLeads = getLeadsByStage(stage.id);
      const totalValue = stageLeads.length * 500000; // Approximate deal value (FRw)
      metrics[stage.id] = {
        count: stageLeads.length,
        total: totalValue,
        percentage: leads.length > 0 ? Math.round((stageLeads.length / leads.length) * 100) : 0
      };
    });
    return metrics;
  }, [leads, getLeadsByStage, stages]);

  const metrics = calculateMetrics();

  // Handle drag start
  const handleDragStart = (lead, stage) => {
    setDraggedLead(lead);
  };

  // Handle drag over
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Handle drop
  const handleDrop = async (toStage) => {
    if (!draggedLead) return;

    try {
      const response = await api.put(`/leads/${draggedLead._id}`, { ...draggedLead, status: toStage }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setLeads(leads.map(l => l._id === response.data._id ? response.data : l));
    } catch (error) {
      console.error('Error updating lead:', error);
    }

    setDraggedLead(null);
  };

  // Pipeline stats
  const totalLeads = leads.length;
  const convertedLeads = leads.filter(l => l.status === 'converted').length;
  const winRate = totalLeads > 0 ? Math.round((convertedLeads / totalLeads) * 100) : 0;
  const pipelineValue = convertedLeads * 500000;
  const avgDealSize = totalLeads > 0 ? Math.round((pipelineValue / totalLeads) * 100) / 100 : 0;

  if (loading) {
    return <div className="pipeline-loading">Loading pipeline...</div>;
  }

  return (
    <div className="pipeline-container">
      <div className="pipeline-header">
        <div className="header-content">
          <h1>🎯 Sales Pipeline</h1>
          <p className="subtitle">Track deals through every stage of your sales process</p>
        </div>
      </div>

      {/* Pipeline Metrics */}
      <div className="pipeline-metrics">
        <div className="metric-card">
          <div className="metric-icon"><FaChartLine /></div>
          <div className="metric-info">
            <span className="metric-label">Total Leads</span>
            <span className="metric-value">{totalLeads}</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon"><TrendingIcon /></div>
          <div className="metric-info">
            <span className="metric-label">Win Rate</span>
            <span className="metric-value">{winRate}%</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon"><FaChartLine /></div>
          <div className="metric-info">
            <span className="metric-label">Pipeline Value</span>
            <span className="metric-value">FRw{(pipelineValue / 1000).toFixed(0)}K</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon"><FaPercent /></div>
          <div className="metric-info">
            <span className="metric-label">Avg Deal Size</span>
            <span className="metric-value">FRw{avgDealSize.toFixed(0)}</span>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="pipeline-board">
        {stages.map(stage => {
          const stageLeads = getLeadsByStage(stage.id);
          const stageMetrics = metrics[stage.id];

          return (
            <div
              key={stage.id}
              className="pipeline-column"
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(stage.id)}
            >
              {/* Stage Header */}
              <div className="stage-header" style={{ borderTopColor: stage.color }}>
                <div className="stage-title">
                  <span className="stage-icon">{stage.icon}</span>
                  <h3>{stage.label}</h3>
                </div>
                <div className="stage-badge">{stageLeads.length}</div>
              </div>

              {/* Stage Metrics */}
              <div className="stage-metrics">
                <div className="metric-small">
                  <span className="metric-small-label">Value</span>
                  <span className="metric-small-value">FRw{(stageMetrics.total / 1000).toFixed(0)}K</span>
                </div>
                <div className="metric-small">
                  <span className="metric-small-label">%</span>
                  <span className="metric-small-value">{stageMetrics.percentage}%</span>
                </div>
              </div>

              {/* Lead Cards */}
              <div className="stage-cards">
                {stageLeads.length === 0 ? (
                  <div className="empty-state">
                    <p>No leads</p>
                  </div>
                ) : (
                  stageLeads.map(lead => (
                    <div
                      key={lead._id}
                      className="lead-card"
                      draggable
                      onDragStart={() => handleDragStart(lead, stage.id)}
                      style={{ borderLeftColor: stage.color }}
                    >
                      <div className="lead-drag-handle">
                        <FaGripHorizontal />
                      </div>
                      <div className="lead-content">
                        <h4 className="lead-name">{lead.name}</h4>
                        <p className="lead-company">{lead.company || 'No company'}</p>
                        <p className="lead-email">{lead.email}</p>
                        <div className="lead-meta">
                          <span className="lead-source">{lead.source || 'Unknown'}</span>
                          <span className="lead-value">~FRw500K</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Add Lead Button */}
              <button className="btn-add-lead">
                <FaPlus /> Add Lead
              </button>
            </div>
          );
        })}
      </div>

      {/* Stage Progression */}
      <div className="stage-progression">
        <h2>Deal Progression</h2>
        <div className="progression-chart">
          {stages.map((stage, index) => (
            <div key={stage.id} className="progression-step">
              <div className="progression-value">
                <span>{metrics[stage.id].count}</span>
              </div>
              <div className="progression-label">{stage.label}</div>
              {index < stages.length - 1 && (
                <div className="progression-arrow">
                  <FaArrowRight />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stage Conversion Rates */}
      <div className="conversion-rates">
        <h2>Conversion Rates</h2>
        <div className="rates-grid">
          {stages.map((stage, index) => {
            if (index === stages.length - 1) return null;
            const nextStage = stages[index + 1];
            const current = metrics[stage.id].count;
            const next = metrics[nextStage.id].count;
            const rate = current > 0 ? Math.round((next / current) * 100) : 0;

            return (
              <div key={`${stage.id}-${nextStage.id}`} className="rate-card">
                <div className="rate-title">{stage.label} → {nextStage.label}</div>
                <div className={`rate-value ${rate >= 50 ? 'high' : rate >= 25 ? 'medium' : 'low'}`}>
                  {rate}%
                </div>
                <div className="rate-details">
                  {current} → {next}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Helper component for trending icon
function TrendingIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 13h2v8H3V13zm4-8h2v16H7V5zm4-2h2v18h-2V3zm4 4h2v14h-2V7zm4-2h2v16h-2V5z" />
    </svg>
  );
}

export default Pipeline;
