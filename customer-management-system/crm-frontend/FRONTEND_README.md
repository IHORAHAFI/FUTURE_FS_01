# VividCRM Frontend - Modern Dashboard

A beautiful, responsive CRM dashboard built with React and modern design patterns.

## 📁 Project Structure

```
crm-frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Sidebar.js       # Navigation sidebar
│   │   ├── Topbar.js        # Top menu bar with search & profile
│   │   ├── KPICard.js       # Key Performance Indicator cards
│   │   ├── Charts.js        # Revenue & Customer Distribution charts
│   │   ├── CustomerCards.js # Customer list display
│   │   └── Panels.js        # Activities & AI Recommendations panels
│   ├── pages/               # Page components
│   │   ├── Dashboard.js     # Main dashboard page
│   │   └── Login.js         # Login page
│   ├── layouts/             # Layout components
│   │   └── MainLayout.js    # Main layout wrapper
│   ├── styles/              # CSS files
│   │   ├── globals.css      # Global styles & theme
│   │   ├── Sidebar.css
│   │   ├── Topbar.css
│   │   ├── MainLayout.css
│   │   ├── KPICard.css
│   │   ├── Charts.css
│   │   ├── CustomerCards.css
│   │   ├── Panels.css
│   │   ├── Dashboard.css
│   │   └── Login.css
│   ├── App.js              # Main app component
│   ├── App.css
│   ├── index.js            # React entry point
│   └── index.css           # Global HTML styles
└── package.json            # Dependencies
```

## 🎨 Features

- **Modern Dashboard**: Beautiful glassmorphis design with smooth animations
- **KPI Metrics**: Display key performance indicators (Total Customers, Active, Retention, Revenue, etc.)
- **Analytics Charts**: Revenue trend line chart & customer distribution donut chart
- **Responsive Layout**: Sidebar navigation + main content area
- **Customer Cards**: Display recent customer details with company info
- **Activities Panel**: Show recent activities
- **AI Recommendations**: AI-powered suggestions panel
- **Authentication**: Login system integrated with backend
- **Dark Theme**: Professional dark theme with cyan and purple accents

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ 
- npm or yarn
- Backend server running on http://localhost:5000

### Installation

1. Navigate to the frontend directory:
```bash
cd crm-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

### Login Credentials (Demo)
- Username: `admin`
- Password: `admin123`

## 📦 Dependencies

- **react**: ^19.2.4 - React library
- **react-dom**: ^19.2.4 - React DOM
- **recharts**: ^3.8.1 - Charting library
- **react-icons**: ^5.6.0 - Icon library
- **axios**: ^1.14.0 - HTTP client

## 🎯 Component Architecture

### Components Breakdown

**Sidebar.js**
- Navigation menu with menu items
- Active section highlighting
- Logout functionality

**Topbar.js**
- Search functionality
- Notification bell with badge
- Settings icon
- User profile with online status

**KPICard.js**
- Reusable card component for metrics
- Trend indicators
- Multiple background styles

**Charts.js**
- RevenueChart: Line chart showing revenue trends
- CustomerDistributionChart: Donut chart for customer segments

**CustomerCards.js**
- List of recent customers
- Company badge
- Manager assignment display

**Panels.js**
- ActivitiesPanel: Recent activities overview
- AIRecommendations: AI-powered suggestions

**Dashboard.js**
- Main page combining all components
- KPI grid layout
- Chart section
- Right sidebar panels

**MainLayout.js**
- Wrapper component for authenticated pages
- Combines Sidebar, Topbar, and main content

**Login.js**
- Authentication form
- Demo credentials display
- Error handling

## 🎨 Color Theme

- Primary Dark: `#1a2332`
- Darker: `#0f1419`
- Cyan (Primary): `#00d4d4`
- Purple (Accent): `#a855f7`
- Yellow: `#fbbf24`
- Pink: `#ec4899`

## 📱 Responsive Design

- Desktop (1600px+): Full KPI grid (6 columns)
- Laptop (1200px+): 3-column layout
- Tablet (768px+): 2-column layout
- Mobile: Stacked layout

## 🔄 Backend Integration

The frontend connects to the backend API at `http://localhost:5000/api`

**API Endpoints Used:**
- `POST /api/login` - User authentication
- `GET /api/leads` - Fetch customers
- `POST /api/leads` - Create customer
- `PATCH /api/leads/:id/status` - Update customer status
- `DELETE /api/leads/:id` - Delete customer

## 🚨 Keep Backend & Frontend Separate

**Important:** The backend (Express/MongoDB) and frontend (React) are completely separated:
- Backend runs on port 5000
- Frontend runs on port 3000
- Communication via REST API only
- Each has its own package.json and dependencies
- Both can be deployed independently

## 📝 Future Enhancements

- [ ] Customers management page
- [ ] Pipeline management
- [ ] Analytics dashboard
- [ ] Campaign management
- [ ] Team management
- [ ] Integration marketplace
- [ ] Real-time notifications
- [ ] Data export functionality

## 📄 License

ISC

## 👨‍💻 Development

To modify components, simply edit files in the `src/` directory. Changes will hot-reload automatically during development.

For styling changes, modify the corresponding CSS files in `src/styles/`.

## 🐛 Troubleshooting

**Backend connection error?**
- Ensure backend is running on http://localhost:5000
- Check CORS is enabled in backend

**Styles not loading?**
- Clear browser cache
- Restart the development server

**Login not working?**
- Ensure backend `/api/login` endpoint is working
- Check network tab in browser DevTools
