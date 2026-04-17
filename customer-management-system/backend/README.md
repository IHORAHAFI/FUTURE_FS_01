# 🚀 Mini CRM - Client Lead Management System

A simple but powerful CRM application to manage client leads from website contact forms. Built with Node.js/Express backend and vanilla JavaScript frontend.

## 📋 Features

✅ **Lead Management**
- Add, view, edit, and delete leads
- Organize leads by status (New, Contacted, Converted)
- Add notes and follow-up information for each lead
- Track lead source (website, phone, referral, etc.)

✅ **Admin Authentication**
- Secure login system with JWT tokens
- Token-based API authentication
- 7-day token expiration for security

✅ **Dashboard Statistics**
- Real-time lead count statistics
- Visual breakdown by status
- Quick overview of business metrics

✅ **Responsive Design**
- Works on desktop and mobile devices
- Modern gradient-based UI
- Smooth animations and transitions

## 🛠️ Tech Stack

**Backend:**
- Node.js
- Express.js
- MongoDB Atlas
- JWT Authentication
- Bcryptjs for password hashing

**Frontend:**
- HTML5
- CSS3 (with gradients and animations)
- Vanilla JavaScript (ES6+)
- REST API integration

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB Atlas account
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   node server.js
   ```

You should see:
```
🚀 Server running on http://localhost:5000
🔗 MongoDB status: Connected
```

## 🚀 Getting Started

### 1. Setup Admin Account

Visit: http://localhost:5000

You'll see the login page. Click "Setup Admin" button to create the first user:
- **Username:** root
- **Password:** Damascene@2000

### 2. Login

Use the credentials created in step 1.

### 3. Start Adding Leads

- Click "+ Add New Lead" to create new leads
- Fill in: Name, Email, Source, Status, and Notes
- View leads in the table below
- Click "View" to see details and add notes
- Update status to track lead progress
- Click "Delete" to remove leads

## 📊 API Endpoints

### Authentication
- `POST /api/setup` - Create admin user (first time only)
- `POST /api/login` - Login and get JWT token

### Leads (Require Token)
- `GET /api/leads` - Get all leads
- `GET /api/leads/:id` - Get single lead
- `POST /api/leads` - Create new lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead
- `PATCH /api/leads/:id/status` - Update lead status
- `POST /api/leads/:id/notes` - Add/update notes

### Dashboard
- `GET /api/stats` - Get dashboard statistics

## 📁 Project Structure

```
backend/
├── server.js           # Main Express server
├── package.json        # Dependencies
├── public/             # Frontend files
│   ├── index.html      # Main HTML file
│   ├── styles.css      # Styling
│   └── script.js       # Frontend logic
```

## 🔐 Security Features

- JWT token-based authentication
- Bcryptjs password hashing
- CORS configuration
- Token expiration (7 days)
- Input validation

## 📝 Example Usage

### Create a Lead via API

```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "source": "website",
    "status": "new",
    "notes": "Initial contact from lead form"
  }'
```

### Update Lead Status

```bash
curl -X PATCH http://localhost:5000/api/leads/LEAD_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"status": "contacted"}'
```

## 🐛 Troubleshooting

### "Connection error: bad auth"
- Verify MongoDB Atlas credentials in server.js
- Check if the database user "root" exists
- Confirm password is "Damascene@2000"

### "Cannot GET /" when visiting localhost:5000
- Make sure `express.static('public')` is configured in server.js
- Check that public/ folder exists with index.html

### "Invalid token provided"
- Try logging out and logging back in
- Clear browser localStorage: Press F12 → Application → localStorage → Clear All

### Leads not loading
- Ensure MongoDB connection is successful (check server console)
- Verify API token in localStorage (F12 → Console → localStorage.authToken)

## 🎯 Next Steps

1. Deploy to production (Heroku, AWS, DigitalOcean, etc.)
2. Add email notifications for lead updates
3. Implement lead pipeline with custom stages
4. Add export to CSV/PDF functionality
5. Create admin user management
6. Add lead activity timeline

## 📧 Admin Credentials

**Default:**
- Username: `root`
- Password: `Damascene@2000`

**Note:** Change these credentials after first setup for security!

## 📄 License

ISC

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review MongoDB Atlas status
3. Ensure all dependencies are installed
4. Check browser console for errors (F12)

---

**Happy Lead Management! 🎉**
