import React, { useMemo } from 'react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import '../styles/Charts.css';

function RevenueChart() {
  // Simulated daily revenue data (last 8 days)
  const data = [
    { name: 'Day 1', revenue: 1000000 },
    { name: 'Day 2', revenue: 1500000 },
    { name: 'Day 3', revenue: 1200000 },
    { name: 'Day 4', revenue: 2000000 },
    { name: 'Day 5', revenue: 2200000 },
    { name: 'Day 6', revenue: 1800000 },
    { name: 'Day 7', revenue: 2500000 },
    { name: 'Day 8', revenue: 2800000 },
  ];

  return (
    <div className="chart-container revenue-chart">
      <h3>Revenue Trend (Daily)</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00D4D4" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#00D4D4" stopOpacity={0.2} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3f5f" />
          <XAxis dataKey="name" stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1f2b3c', border: '1px solid #00D4D4', borderRadius: '8px' }}
            formatter={(value) => `FRw${(value/1000000).toFixed(1)}M`}
          />
          <Line type="monotone" dataKey="revenue" stroke="#00D4D4" strokeWidth={3} dot={false} fillOpacity={1} fill="url(#colorRevenue)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function CustomerDistributionChart({ leads = [] }) {
  // Calculate distribution by source
  const distribution = useMemo(() => {
    if (!leads || leads.length === 0) {
      return [
        { name: 'No Data', value: 100 }
      ];
    }

    const sources = {};
    leads.forEach(lead => {
      const source = lead.source || 'Unknown';
      sources[source] = (sources[source] || 0) + 1;
    });

    return Object.entries(sources).map(([source, count]) => ({
      name: source,
      value: count
    }));
  }, [leads]);

  const COLORS = ['#FFD700', '#1E90FF', '#FF69B4', '#00D4D4', '#A855F7', '#FF6347', '#32CD32'];

  return (
    <div className="chart-container distribution-chart">
      <h3>Leads by Source</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={distribution}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {distribution.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `${value} leads`} />
        </PieChart>
      </ResponsiveContainer>
      <div className="legend">
        {distribution.map((item, index) => (
          <div key={item.name} className="legend-item">
            <span className="legend-color" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
            <span className="legend-label">{item.name} <strong>{item.value}</strong></span>
          </div>
        ))}
      </div>
    </div>
  );
}

export { RevenueChart, CustomerDistributionChart };
