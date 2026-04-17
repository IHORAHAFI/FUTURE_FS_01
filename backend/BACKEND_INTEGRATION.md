# VividCRM Backend - Server Setup

Express.js server with MongoDB for managing CRM data.

## 📁 Backend Structure

```
backend/
├── server.js           # Main server file with API routes
├── package.json        # Dependencies
└── README.md          # Original backend README
```

## ⚙️ Dependencies

```json
{
  "bcryptjs": "^3.0.3",        // Password hashing
  "cors": "^2.8.6",            // Cross-origin requests
  "dotenv": "^17.4.0",         // Environment variables
  "express": "^5.2.1",         // Web framework
  "jsonwebtoken": "^9.0.3",    // JWT authentication
  "mongoose": "^9.3.3"         // MongoDB ODM
}
```

## 🚀 Getting Started

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Start the Server

```bash
node server.js
```

Server will start on `http://localhost:5000`

You should see:
```
✅ Connected to MongoDB Atlas!
```

## 🔌 API Endpoints

### Authentication

**POST /api/setup**
- Creates initial admin user
- Returns: Setup confirmation
- Run once during initial setup

**POST /api/login**
- Authenticates user
- Body: `{ username: string, password: string }`
- Returns: `{ token: JWT_TOKEN }`

### Leads/Customers (All require JWT token in Authorization header)

**GET /api/leads**
- Fetch all leads/customers
- Header: `Authorization: Bearer <token>`
- Returns: Array of leads

**POST /api/leads**
- Create new lead
- Body: `{ name, email, source, notes }`
- Returns: Created lead object

**PATCH /api/leads/:id/status**
- Update lead status
- Body: `{ status: string }`
- Returns: Updated lead object

**DELETE /api/leads/:id**
- Delete a lead
- Returns: Confirmation

## 📊 Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  username: String,
  password: String (hashed)
}
```

### Lead Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  source: String,
  status: String (default: 'new'),
  notes: String,
  createdAt: Date (default: now)
}
```

## 🔐 Security Notes

### Current Setup (for development only)
- JWT_SECRET: hardcoded as 'mysecretkey'
- MONGODB_URI: includes credentials in string

### Production Requirements ⚠️
Create a `.env` file:
```env
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
NODE_ENV=production
```

Then update `server.js`:
```javascript
require('dotenv').config();
const port = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;
const JWT_SECRET = process.env.JWT_SECRET;
```

## ✅ Testing the API

### 1. Setup Admin User
```bash
curl -X POST http://localhost:5000/api/setup
```

Response:
```json
{ "message": "Admin created! Use admin/admin123" }
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

Response:
```json
{ "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
```

### 3. Get Leads (with token)
```bash
curl -X GET http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🔄 CORS Configuration

CORS is enabled for all origins (development only):
```javascript
app.use(cors());
```

For production, configure specific origins:
```javascript
app.use(cors({
  origin: 'https://yourdomain.com',
  credentials: true
}));
```

## 📝 Current Demo Data

After setup, you can login with:
- Username: `admin`
- Password: `admin123`

## 🚨 IMPORTANT: Keep Backend & Frontend Separated

✅ **DO:**
- Keep backend in `backend/` folder
- Keep frontend in `crm-frontend/` folder
- Use separate ports (5000 and 3000)
- Communicate only via REST API
- Deploy separately

❌ **DON'T:**
- Mix frontend code into backend
- Mix backend code into frontend
- Put frontend files in backend public folder
- Share node_modules

## 🔌 Frontend Integration

The **frontend connects to this backend** at:
```
http://localhost:5000/api
```

Frontend configuration in `crm-frontend/src/pages/Login.js`:
```javascript
const API_URL = 'http://localhost:5000/api';
const response = await axios.post(API_URL + '/login', {...});
```

## 🌐 Deployment

### Backend Deployment Options:
1. **Heroku** - Easy deployment with Git integration
2. **AWS (EC2/Elastic Beanstalk)** - Scalable solution
3. **DigitalOcean** - Affordable VPS option
4. **Railway** - Modern deployment platform

### Frontend Deployment Options:
1. **Vercel** - Best for React apps, free tier
2. **Netlify** - Easy deployment with Git integration
3. **AWS S3 + CloudFront** - Scalable CDN
4. **GitHub Pages** - Free but limited features

## 📚 Mongoose Methods Used

- `mongoose.connect()` - Connect to MongoDB
- `mongoose.model()` - Create models
- `.find()` - Get all documents
- `.findOne()` - Find single document
- `.findByIdAndUpdate()` - Update by ID
- `.findByIdAndDelete()` - Delete by ID
- `.save()` - Save new document

## 🔍 Debugging

Enable MongoDB debug logs:
```javascript
mongoose.set('debug', true);
```

Enable Express logs:
```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

## 📖 References

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [JWT Introduction](https://jwt.io/introduction)
- [bcryptjs Documentation](https://github.com/dcodeIO/bcrypt.js)

## 🆘 Common Issues

**MongoDB Connection Error**
- Check MongoDB URI is correct
- Verify IP whitelist includes your IP
- Ensure VPN is not interfering

**CORS Error**
- Backend CORS is enabled, should not be an issue
- Check browser DevTools console for full error

**JWT Token Error**
- Token may be expired
- Ensure "Bearer " prefix is included in header
- Check JWT_SECRET matches on backend

**Password Incorrect**
- Passwords are hashed with bcryptjs
- Default demo: `admin123`
- Can't retrieve forgotten passwords

---

**Remember:** Always keep backend and frontend as separate projects in separate directories!
