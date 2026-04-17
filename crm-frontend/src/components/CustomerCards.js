import React, { useMemo } from 'react';
import '../styles/CustomerCards.css';

const DEAL_VALUE = 500000;

function CustomerCards({ leads = [] }) {
  // Get recent converted/contacted leads
  const recentCustomers = useMemo(() => {
    if (!leads || leads.length === 0) return [];
    
    return leads
      .filter(lead => lead.status === 'converted' || lead.status === 'contacted')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 4)
      .map((lead, index) => ({
        id: lead._id || index,
        name: lead.name || 'Unknown',
        company: lead.company || 'N/A',
        amount: lead.status === 'converted' ? `FRw${(DEAL_VALUE / 1000000).toFixed(1)}M` : 'In Progress',
        email: lead.email || 'N/A',
        avatar: (lead.name || 'U').charAt(0).toUpperCase(),
        status: lead.status
      }));
  }, [leads]);

  return (
    <div className="customer-cards-container">
      <h3>Recent Leads</h3>
      <div className="customer-list">
        {recentCustomers.length > 0 ? (
          recentCustomers.map((customer) => (
            <div key={customer.id} className="customer-card">
              <div className="customer-avatar">{customer.avatar}</div>
              <div className="customer-info">
                <div className="info-top">
                  <p className="customer-name">{customer.name}</p>
                  <p className="customer-amount">{customer.amount}</p>
                </div>
                <div className="info-bottom">
                  <span className="company-badge">{customer.company}</span>
                  <span className={`status-badge status-${customer.status}`}>{customer.status}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data">No recent leads</div>
        )}
      </div>
    </div>
  );
}

export default CustomerCards;
