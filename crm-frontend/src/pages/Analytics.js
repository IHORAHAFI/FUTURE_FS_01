import React, { useState } from 'react';
import { FaChartBar, FaChartLine, FaDownload } from 'react-icons/fa';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import KPICard from '../components/KPICard';
import '../styles/Analytics.css';

function Analytics() {
  const [dateRange, setDateRange] = useState('month');

  // Analytics data
  const performanceData = [
    { name: 'Week 1', leads: 145, conversions: 23, revenue: 4600 },
    { name: 'Week 2', leads: 198, conversions: 31, revenue: 6200 },
    { name: 'Week 3', leads: 156, conversions: 28, revenue: 5600 },
    { name: 'Week 4', leads: 234, conversions: 42, revenue: 8400 },
  ];

  const conversionFunnelData = [
    { name: 'Leads', value: 1000, fill: '#00d4ff' },
    { name: 'Contacted', value: 680, fill: '#0096d6' },
    { name: 'Qualified', value: 420, fill: '#8b5cf6' },
    { name: 'Converted', value: 124, fill: '#06b6d4' },
  ];

  const sourcePerformanceData = [
    { name: 'Website', value: 350, percentage: 35 },
    { name: 'Email', value: 240, percentage: 24 },
    { name: 'Social Media', value: 200, percentage: 20 },
    { name: 'Referral', value: 140, percentage: 14 },
    { name: 'Other', value: 70, percentage: 7 },
  ];

  const monthlyTrendData = [
    { month: 'Jan', leads: 420, conversions: 45, customers: 145 },
    { month: 'Feb', leads: 520, conversions: 62, customers: 168 },
    { month: 'Mar', leads: 680, conversions: 88, customers: 195 },
    { month: 'Apr', leads: 734, conversions: 124, customers: 250 },
    { month: 'May', leads: 890, conversions: 152, customers: 312 },
    { month: 'Jun', leads: 1024, conversions: 198, customers: 385 },
  ];

  const analyticsMetrics = {
    totalLeads: 5640,
    totalConversions: 567,
    conversionRate: '10.05%',
    averageValue: 'FRw4,250',
    leadSources: 5,
    topSource: 'Website (35%)',
  };

  const COLORS = ['#00d4ff', '#0096d6', '#8b5cf6', '#06b6d4', '#0f766e'];

  const handleExport = () => {
    const reportData = {
      dateRange,
      analyticsMetrics,
      performanceData,
      conversionFunnelData,
      sourcePerformanceData,
      monthlyTrendData,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `DamasceCRM_Analytics_Report_${dateRange}_${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <div className="header-content">
          <h1>Analytics & Insights</h1>
          <p className="subtitle">Track your business performance and metrics</p>
        </div>
        <div className="header-controls">
          <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="date-range-select">
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button className="btn-export" onClick={handleExport}>
            <FaDownload /> Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics Row */}
      <div className="analytics-metrics-grid">
        <KPICard
          title="Total Leads"
          value={analyticsMetrics.totalLeads}
          icon={FaChartLine}
          bgClass="kpi-cyan"
          trend="up"
          trendValue="+12.5%"
        />
        <KPICard
          title="Conversions"
          value={analyticsMetrics.totalConversions}
          bgClass="kpi-purple"
          trend="up"
          trendValue="+8.2%"
        />
        <KPICard
          title="Conversion Rate"
          value={analyticsMetrics.conversionRate}
          bgClass="kpi-cyan"
          trend="up"
          trendValue="+1.2%"
        />
        <KPICard
          title="Average Order Value"
          value={analyticsMetrics.averageValue}
          icon={FaChartBar}
          bgClass="kpi-purple"
          trend="up"
          trendValue="+5.8%"
        />
      </div>

      {/* Charts Section */}
      <div className="analytics-charts-container">
        {/* Performance Over Time */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Performance Over Time</h3>
            <p className="chart-subtitle">Weekly metrics</p>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend />
                <Line type="monotone" dataKey="leads" stroke="#00d4ff" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="conversions" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Conversion Funnel</h3>
            <p className="chart-subtitle">Lead to customer journey</p>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={conversionFunnelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Bar dataKey="value" fill="#00d4ff" radius={[8, 8, 0, 0]}>
                  {conversionFunnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Source Distribution */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Lead Sources</h3>
            <p className="chart-subtitle">Where your leads come from</p>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sourcePerformanceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sourcePerformanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="chart-card wide">
          <div className="chart-header">
            <h3>6-Month Trend Analysis</h3>
            <p className="chart-subtitle">Leads, conversions, and customer growth</p>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend />
                <Bar dataKey="leads" fill="#00d4ff" radius={[8, 8, 0, 0]} />
                <Bar dataKey="conversions" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="customers" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <div className="analytics-insights">
        <h3>📊 Key Insights</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-icon">📈</div>
            <div className="insight-content">
              <h4>Strong Performance</h4>
              <p>Your conversion rate is 10.05%, which is 25% above industry average. Keep up the good work!</p>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">🎯</div>
            <div className="insight-content">
              <h4>Top Lead Source</h4>
              <p>Website generates 35% of your leads. Consider increasing investment in SEO and content marketing.</p>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">💡</div>
            <div className="insight-content">
              <h4>Growth Opportunity</h4>
              <p>Email marketing shows strong potential. Currently 24% of leads, with high-quality engagement metrics.</p>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">⚡</div>
            <div className="insight-content">
              <h4>Quick Win</h4>
              <p>Focus on "Qualified" stage - current conversion is 28%. Slight optimization could boost overall revenue by 15%.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
