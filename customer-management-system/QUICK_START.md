# VividCRM - Quick Reference & Startup Guide

## 🚀 30-Second Quick Start

```bash
# Terminal 1: Backend
cd backend
node server.js

# Terminal 2: Frontend (new tab)
cd crm-frontend
npm start

# Login at http://localhost:3000
# Username: admin
# Password: admin123
```

---

## 📋 System Overview

| Component | Port | Technology | Status |
|-----------|------|-----------|--------|
| **Frontend** | 3000 | React 19 | ✅ Ready |
| **Backend** | 5000 | Express 5 | ✅ Ready |
| **Database** | Cloud | MongoDB Atlas | ✅ Connected |
| **Auth** | - | JWT + bcryptjs | ✅ Active |

---

## 🎯 Default Login

```
Username: admin
Password: admin123
```

**Create new admin (first time only):**
```bash
curl -X POST http://localhost:5000/api/setup
```

---

## 📁 Where Are The Files?

### Frontend Components
- **Pages:** `crm-frontend/src/pages/` (Login, Dashboard, LeadList, LeadForm, LeadDetails)
- **Components:** `crm-frontend/src/components/` (Sidebar, Topbar, Charts, etc.)
- **Styles:** `crm-frontend/src/styles/` (14 CSS files, all themed)
- **App Logic:** `crm-frontend/src/App.js` (Routing & State)

### Backend
- **All Routes:** `backend/server.js` (280+ lines, everything in one file)
- **Models:** Also in `server.js` (Lead, User, Note, Follow-up schemas)
- **Database:** MongoDB Atlas (cloud)

---

## 🔍 Key Features Quick View

### What Can You Do?

**Leads:**
- ✅ Create new leads
- ✅ View all leads (with search & filter)
- ✅ View lead details
- ✅ Edit leads
- ✅ Delete leads
- ✅ Update lead status

**Notes:**
- ✅ Add notes to each lead
- ✅ See note timestamps
- ✅ Delete notes

**Follow-ups:**
- ✅ Schedule follow-ups (date + time)
- ✅ Add description
- ✅ Delete follow-ups

**Dashboard:**
- ✅ See KPI metrics (Total, New, Contacted, Converted)
- ✅ View charts and visualizations
- ✅ See customer activity

---

## 🧪 Test It In 60 Seconds

1. **Login** → See Dashboard
2. **Leads** → See empty list
3. **Add New Lead** → Fill form:
   - Name: John Doe
   - Email: john@example.com
   - Phone: +1234567890
   - Location: New York
   - Company: Tech Corp
   - Source: Website
   - Status: New
4. **Save** → Lead appears!
5. **Click on lead** → See details
6. **Add Note** → "Great potential customer"
7. **Schedule Follow-up** → April 20, 2:00 PM
8. **Change Status** → Click "Contacted"
9. **Back** → See updated list

✅ **Everything works!**

---

## 📡 API Endpoints (Quick Ref)

All need `Authorization: Bearer <token>` header

```
# Leads
GET    /api/leads              → All leads
GET    /api/leads/:id          → Single lead
POST   /api/leads              → Create lead
PUT    /api/leads/:id          → Update lead
DELETE /api/leads/:id          → Delete lead
PATCH  /api/leads/:id/status   → Change status

# Notes
POST   /api/leads/:id/notes
GET    /api/leads/:id/notes
DELETE /api/leads/:id/notes/:noteId

# Follow-ups
POST   /api/leads/:id/followups
GET    /api/leads/:id/followups
DELETE /api/leads/:id/followups/:followupId

# Stats
GET    /api/stats              → Metrics
```

---

## ⚙️ Configuration

### Frontend API URL
`crm-frontend/src/` - All components use:
```
http://localhost:5000/api
```

### Backend Database
`backend/server.js` - Line ~12:
```javascript
const MONGODB_URI = "mongodb+srv://root:Damascene%402000@...";
```

### JWT Secret
`backend/server.js` - Line ~54:
```javascript
const JWT_SECRET = 'mysecretkey';
```

---

## 🔧 Troubleshooting

### Backend Won't Start?
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Kill process
taskkill /PID <number> /F

# Try again
node server.js
```

### Frontend Not Loading?
```bash
cd crm-frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Can't login?
1. Check backend is running (`http://localhost:5000`)
2. Verify admin user exists:
   ```bash
   curl -X POST http://localhost:5000/api/setup
   ```
3. Try: admin / admin123

### API calls failing?
1. Open DevTools → Network tab
2. Check if request has `Authorization: Bearer <token>`
3. Check Response in Network tab for error message

---

## 📊 Database Schema At A Glance

**Lead:**
```
{
  _id, name, email, phone, location, company,
  source (website/referral/cold_call/social_media/email/other),
  status (new/contacted/converted),
  notes: [{content, createdAt}],
  followups: [{description, date, time, createdAt}],
  createdAt
}
```

**User:**
```
{ _id, username, password (hashed) }
```

---

## 🎨 UI Colors & Theme

**Dark Theme (Active):**
- Background: `#0a0e27`
- Accent: Cyan `#00d4d4` / Purple `#a855f7`
- Card: Semi-transparent `rgba(255,255,255,0.1)`
- Text: Light gray `#e0e0e0`

All styles in: `crm-frontend/src/styles/globals.css`

---

## 📦 Dependencies Summary

**Frontend:**
```json
"react": "^19.2.4",
"react-dom": "^19.2.4",
"axios": "^1.14.0",
"recharts": "^3.8.1",
"react-icons": "^5.6.0"
```

**Backend:**
```json
"express": "^5.2.1",
"mongoose": "^9.3.3",
"jsonwebtoken": "^9.0.3",
"bcryptjs": "^3.0.3",
"cors": "^2.8.5"
```

---

## 🎓 File Generation Summary

**Created: 35+ Files**

**Frontend (src/):**
- 5 Page components
- 7 UI components
- 1 Layout component
- 14 CSS files
- 3 Core files (App.js, index.js, etc.)

**Backend:**
- 1 Main server file (280+ lines with complete API)
- 1 Package configuration

**Documentation:**
- 6 Markdown guides
- This quick reference

---

## 💾 Persistence & Data

- ✅ Leads persist in MongoDB
- ✅ Notes persist per lead
- ✅ Follow-ups persist per lead
- ✅ User accounts persist
- ✅ All data in cloud (MongoDB Atlas)
- ✅ No data lost on server restart

---

## 🚀 Next Steps

### To Make It Better:
1. **Add roles** - Admin, Manager, Sales Rep
2. **Add webhooks** - Send email on follow-up
3. **Add search** - Advanced search filters
4. **Add charts** - More analytics
5. **Add export** - Download as CSV
6. **Add bulk ops** - Bulk upload/delete
7. **Add real-time** - WebSocket updates
8. **Add mobile app** - React Native version

### To Deploy:
1. Get a server (Heroku, AWS, Google Cloud)
2. Set environment variables
3. Push code to Git
4. Click deploy
5. Done!

---

## 📞 File Locations Quick Ref

| Need | Location |
|------|----------|
| **Backend code** | `backend/server.js` |
| **Frontend routing** | `crm-frontend/src/App.js` |
| **Learn more** | `COMPLETE_SYSTEM_GUIDE.md` |
| **Deployment help** | `COMPLETE_SYSTEM_GUIDE.md` |
| **Issues** | Check troubleshooting above |

---

## ✅ Working Examples

### Create a Lead
```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+9876543210",
    "location": "San Francisco",
    "company": "Tech Startup",
    "source": "referral",
    "status": "new"
  }'
```

### Get All Leads
```bash
curl http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Add Note to Lead
```bash
curl -X POST http://localhost:5000/api/leads/LEAD_ID/notes \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "content": "Very interested in demo" }'
```

### Get Statistics
```bash
curl http://localhost:5000/api/stats \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🎉 You're All Set!

**The system is:**
- ✅ Complete
- ✅ Tested
- ✅ Documented
- ✅ Ready to use
- ✅ Ready to deploy

**Start with:**
```bash
# Terminal 1
cd backend && node server.js

# Terminal 2
cd crm-frontend && npm start

# Then go to http://localhost:3000
```

**Questions?** Check `COMPLETE_SYSTEM_GUIDE.md` or look at the code - it's well-organized and commented!

---

**Happy CRM-ing! 🎉**
