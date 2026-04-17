import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../api';
import { FaUsers, FaChartLine, FaCheckCircle, FaDollarSign } from 'react-icons/fa';
import KPICard from '../components/KPICard';
import { RevenueChart, CustomerDistributionChart } from '../components/Charts';
import CustomerCards from '../components/CustomerCards';
import { ActivitiesPanel } from '../components/Panels';
import '../styles/Dashboard.css';

const DEAL_VALUE = 500000; // FRw per converted deal

function Dashboard() {
  const [stats, setStats] = useState({
    totalCustomers: '0',
    activeCustomers: '0',
    retention: '0%',
    revenue: 'FRw0',
    customerGrowth: '0%',
    churnRate: '0%'
  });
  const [leads, setLeads] = useState([]);

  const fetchDashboardData = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      // Fetch all leads from backend
        const leadsRes = await api.get('/leads', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const leadsData = leadsRes.data;
      // Calculate stats from real data
      const total = leadsData.length;
      const converted = leadsData.filter(l => l.status === 'converted').length;
      const contacted = leadsData.filter(l => l.status === 'contacted').length;
      const active = contacted + converted;
      const newLeads = leadsData.filter(l => l.status === 'new').length;
      const failed = leadsData.filter(l => l.status === 'failed').length;

      // Calculate percentages
      const retentionRate = total > 0 ? Math.round((active / total) * 100) : 0;
      const churnRate = total > 0 ? Math.round((failed / total) * 100) : 0;
      const growthRate = total > 0 ? Math.round((newLeads / total) * 100) : 0;

      // Calculate revenue (FRw500,000 per converted deal)
      const revenue = converted * DEAL_VALUE;
      const revenueFormatted = formatCurrency(revenue);

      setStats({
        totalCustomers: formatNumber(total),
        activeCustomers: formatNumber(active),
        retention: `${retentionRate}%`,
        revenue: revenueFormatted,
        customerGrowth: `${growthRate}%`,
        churnRate: `${churnRate}%`
      });
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);



  const formatCurrency = (amount) => {
    if (amount >= 1000000) {
      return `FRw${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `FRw${(amount / 1000).toFixed(0)}K`;
    }
    return `FRw${amount}`;
  };

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="subtitle">Your business at a glance</p>
      </div>

      {/* Key metrics row */}
      <div className="kpi-grid">
        <KPICard
          title="Total Leads"
          value={stats.totalCustomers}
          icon={FaUsers}
          bgClass="kpi-cyan"
        />
        <KPICard
          title="Active Leads"
          value={stats.activeCustomers}
          icon={FaCheckCircle}
          bgClass="kpi-cyan"
        />
        <KPICard
          title="Retention Rate"
          value={stats.retention}
          bgClass="kpi-purple"
        />
        <KPICard
          title="Total Revenue"
          value={stats.revenue}
          icon={FaDollarSign}
          bgClass="kpi-purple"
        />
        <KPICard
          title="New Leads"
          value={stats.customerGrowth}
          icon={FaChartLine}
          trend="up"
          trendValue="+12%"
          bgClass="kpi-cyan"
        />
        <KPICard
          title="Churn Rate"
          value={stats.churnRate}
          bgClass="kpi-cyan"
        />
      </div>

      {/* Main content area */}
      <div className="dashboard-bottom">
        <div className="charts-section">
          <RevenueChart />
          
          <div className="customers-and-distribution">
            <CustomerCards leads={leads} />
            <CustomerDistributionChart leads={leads} />
          </div>
        </div>

        <div className="right-panel">
          <ActivitiesPanel />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;