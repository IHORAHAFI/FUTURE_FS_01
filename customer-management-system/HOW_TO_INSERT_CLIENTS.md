# 📊 How to Insert Clients into VividCRM System

**Created:** April 8, 2026

---

## 🎯 Quick Overview

There are 4 ways to insert clients (leads) into the system:

1. **☑️ GUI Method** - Using the web interface (easiest)
2. **🔌 API Method** - Using backend API with curl/Postman
3. **📦 Bulk Insert** - Insert multiple leads at once
4. **🗄️ Direct MongoDB** - Direct database insertion (advanced)

---

## Method 1: GUI Method ✅ (Recommended for Single Entries)

### Step-by-Step:

1. **Open VividCRM**: http://localhost:3000
2. **Login**: 
   - Username: `admin`
   - Password: `admin123`
3. **Click "Leads"** in sidebar
4. **Click "Add New Lead"** button
5. **Fill the form**:
   ```
   Name:     [Required] e.g., "John Doe"
   Email:    [Required] e.g., "john@example.com"
   Phone:    [Optional] e.g., "555-1234"
   Location: [Optional] e.g., "New York"
   Company:  [Optional] e.g., "Tech Corp"
   Source:   [Required] Choose from dropdown:
             - website
             - email
             - phone
             - referral
             - other
   Status:   [Required] Choose from dropdown:
             - new (default)
             - contacted
             - converted
   ```
6. **Click "Create Lead"** button
7. **See success message** ✅

### Lead Fields:

| Field | Required | Type | Example |
|-------|----------|------|---------|
| Name | Yes | Text | John Doe |
| Email | Yes | Email | john@company.com |
| Phone | No | Phone | (555) 123-4567 |
| Location | No | Text | New York, NY |
| Company | No | Text | Tech Corp Inc |
| Source | Yes | Dropdown | website, email, phone, referral |
| Status | Yes | Dropdown | new, contacted, converted |

---

## Method 2: API Method 🔌 (For Integration)

### Get Authentication Token:

First, get your JWT token by logging in:

```bash
# Login to get token
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Save this token - you'll use it for all API requests.

### Insert Single Lead via API:

```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-1234",
    "location": "New York",
    "company": "Tech Corp",
    "source": "website",
    "status": "new"
  }'
```

**Response (201 Created):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "location": "New York",
  "company": "Tech Corp",
  "source": "website",
  "status": "new",
  "notes": [],
  "followups": [],
  "createdAt": "2026-04-08T10:30:00Z"
}
```

### Error Responses:

```bash
# Missing required field
400 Bad Request
{
  "error": "Validation error"
}

# Unauthorized (bad token)
401 Unauthorized
{
  "error": "Invalid token"
}
```

---

## Method 3: Bulk Insert 📦 (For Multiple Leads)

### Using Bulk Insert Script:

```bash
# Run the bulk insert script
node bulk-insert-leads.js
```

**What it does:**
1. Creates a new test user
2. Logs in automatically
3. Inserts 5 sample leads
4. Shows results

**Sample Data Inserted:**
```
1. Alice Johnson - alice@techcorp.com - New York
2. Bob Smith - bob@startupinc.com - San Francisco
3. Carol White - carol@enterprise.com - Chicago
4. David Brown - david@growth.com - Austin
5. Eve Davis - eve@innovation.com - Seattle
```

**Output:**
```
🚀 Bulk Lead Insert Script
==================================================

1️⃣  Registering test user...
   ✅ User registered: bulkuser1712576400000

2️⃣  Logging in...
   ✅ Login successful

3️⃣  Inserting 5 leads...
   Lead 1/5: Alice Johnson
   ✅ Successfully inserted: alice@techcorp.com
   
   ... (more leads)

📊 Summary:
   ✅ Inserted: 5 leads
   ❌ Failed: 0 leads
   📊 Total: 5 leads
```

### Customize Bulk Insert:

Edit `bulk-insert-leads.js` and modify this section:

```javascript
const LEADS_TO_INSERT = [
  {
    name: "Your Name",
    email: "email@example.com",
    phone: "555-0001",
    location: "City",
    company: "Company Name",
    source: "website",
    status: "new"
  },
  // Add more leads here...
];
```

Then run: `node bulk-insert-leads.js`

---

## Method 4: Direct MongoDB 🗄️ (Advanced)

### Using MongoDB Atlas:

```bash
# Connect to MongoDB Atlas using MongoDB Compass or CLI
# Database: crm_db
# Collection: leads

# Insert document:
db.leads.insertOne({
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "location": "New York",
  "company": "Tech Corp",
  "source": "website",
  "status": "new",
  "notes": [],
  "followups": [],
  "createdAt": new Date()
})

# Insert multiple:
db.leads.insertMany([
  {
    "name": "Alice",
    "email": "alice@example.com",
    "source": "website",
    "status": "new",
    "notes": [],
    "followups": [],
    "createdAt": new Date()
  },
  // More documents...
])
```

---

## 📋 Valid Values for Dropdown Fields

### Source (where lead comes from):
- `website` - From website
- `email` - Email campaign
- `phone` - Phone call
- `referral` - Referral/recommendation
- `social` - Social media
- `other` - Other source
- Any custom value you enter

### Status (lead stage):
- `new` - New lead (default)
- `contacted` - We've contacted them
- `qualified` - Qualified prospect
- `converted` - Became customer
- Any custom status

---

## ✅ Best Practices

### When to use each method:

**GUI Method** ✅
- Single lead entry
- Manual data entry
- Non-technical users
- Real-time feedback

**API Method** ✅
- Integration with other systems
- Programmatic access
- Third-party tools
- Real-time data sync

**Bulk Insert** ✅
- Multiple leads at once (5-100)
- Testing with sample data
- Initial data migration
- Batch operations

**Direct MongoDB** ✅
- Database migration
- Bulk operations (1000+)
- Advanced queries
- Administrative tasks

---

## 🔍 Verify Inserted Leads

### Via GUI:
1. Login to http://localhost:3000
2. Click "Leads" in sidebar
3. See all leads in the list

### Via API:
```bash
curl -X GET http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Via MongoDB:
```bash
db.leads.find()
db.leads.countDocuments()
```

---

## ❌ Common Issues

### Issue: "Lead not saved"
**Solution:** Check that name and email are filled and email format is valid

### Issue: "401 Unauthorized"
**Solution:** Token expired or invalid. Get new token by logging in again

### Issue: "Network error"
**Solution:** Backend server not running. Run `cd backend && node server.js`

### Issue: Email validation error
**Solution:** Use valid email format: `name@domain.com`

---

## 🎯 Next Steps

After inserting leads:

1. **View Leads**: Click "Leads" in sidebar
2. **Edit Lead**: Click pencil icon
3. **View Details**: Click eye icon
4. **Add Notes**: Click lead to expand
5. **Add Follow-ups**: Set reminders
6. **Change Status**: Update lead stage
7. **Delete Lead**: Click trash icon

---

## 📞 Quick Reference

### Lead Insert via API:

```bash
TOKEN="your_token_here"

curl -X POST http://localhost:5000/api/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Client Name",
    "email": "client@example.com",
    "phone": "555-1234",
    "location": "City",
    "company": "Company",
    "source": "website",
    "status": "new"
  }'
```

### List All Leads:

```bash
curl -X GET http://localhost:5000/api/leads \
  -H "Authorization: Bearer $TOKEN"
```

### Update Lead:

```bash
LEAD_ID="507f1f77bcf86cd799439011"

curl -X PUT http://localhost:5000/api/leads/$LEAD_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"status": "contacted"}'
```

### Delete Lead:

```bash
curl -X DELETE http://localhost:5000/api/leads/$LEAD_ID \
  -H "Authorization: Bearer $TOKEN"
```

---

**Last Updated:** April 8, 2026  
**Status:** ✅ Complete
