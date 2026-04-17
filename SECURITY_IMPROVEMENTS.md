# 🔒 Security Improvements Guide

## Current Security Status: ⚠️ MEDIUM (Needs Hardening)

---

## 🔴 CRITICAL Issues to Fix

### 1. **Hardcoded Secrets in Code** (Line 88, 15-16)
**Current Problem:**
- JWT_SECRET visible in source code
- MongoDB credentials exposed
- Anyone with code access has full system access

**Solution - Use Environment Variables:**

Create a `.env` file:
```
JWT_SECRET=your-super-secret-key-minimum-32-characters-long
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crm_db
NODE_ENV=production
```

Update server.js:
```javascript
require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET;
const MONGODB_URI = process.env.MONGODB_URI;
```

Install dotenv:
```bash
npm install dotenv
```

---

## 🟡 HIGH Priority Fixes

### 2. **Add Rate Limiting** (Prevent Brute Force)
Install package:
```bash
npm install express-rate-limit
```

Add to server.js:
```javascript
const rateLimit = require('express-rate-limit');

// Limit login attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts per window
  message: 'Too many login attempts, try again later'
});

// Limit general requests
const generalLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 100 // 100 requests per minute
});

app.post('/api/login', loginLimiter, async (req, res) => {
  // ... existing login code
});

app.use(generalLimiter);
```

---

### 3. **Input Sanitization** (Prevent Injection Attacks)
Install package:
```bash
npm install express-validator
```

Update registration route:
```javascript
const { body, validationResult } = require('express-validator');

app.post('/api/register', [
  body('username').trim().isAlphanumeric().isLength({ min: 3 }),
  body('password').isLength({ min: 6 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // ... existing registration code
});
```

---

### 4. **HTTPS/SSL** (Production Only)
- Always use HTTPS in production
- Redirect HTTP to HTTPS
- Use certificates from Let's Encrypt (free)

---

## 🟢 MEDIUM Priority Fixes

### 5. **Add Request Logging**
```bash
npm install morgan
```

```javascript
const morgan = require('morgan');
app.use(morgan('combined')); // Logs all HTTP requests
```

---

### 6. **Add HELMET for Security Headers**
```bash
npm install helmet
```

```javascript
const helmet = require('helmet');
app.use(helmet()); // Adds 15+ security headers
```

---

### 7. **Add CORS Whitelist** (Don't Allow All Origins)
Current:
```javascript
app.use(cors()); // ❌ Allows all origins
```

Better:
```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://yourdomain.com'],
  credentials: true,
  optionsSuccessStatus: 200
}));
```

---

### 8. **Add Token Expiration**
Current:
```javascript
const token = jwt.sign({ id: user._id }, JWT_SECRET);
```

Better (with expiration):
```javascript
const token = jwt.sign(
  { id: user._id }, 
  JWT_SECRET,
  { expiresIn: '24h' } // Token expires in 24 hours
);
```

---

### 9. **Add Refresh Tokens**
- Short-lived access tokens (15 minutes)
- Long-lived refresh tokens (7 days)
- More secure than single long-lived token

---

### 10. **Validate MongoDB ObjectID**
```javascript
const mongoose = require('mongoose');

if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
  return res.status(400).json({ error: 'Invalid ID format' });
}
```

---

## 🔵 Frontend Security Best Practices

### ✅ Already Good:
- Token stored in localStorage
- Token sent in Authorization header
- Protected routes check token

### ⚠️ Improvements Needed:
1. **Don't Log Sensitive Data** (user info, tokens, passwords)
2. **Add CSRF Protection** (for forms)
3. **Validate Input on Frontend** (before sending)
4. **Use HTTPOnly Cookies** (instead of localStorage for tokens)

---

## 📋 Implementation Priority

**Week 1 (Critical):**
1. Move secrets to .env file
2. Add rate limiting
3. Add helmet

**Week 2 (High):**
4. Input sanitization
5. CORS whitelist
6. Token expiration

**Week 3 (Medium):**
7. Request logging
8. Refresh tokens
9. SSL/HTTPS setup
10. MongoDB ID validation

---

## Testing Security

```bash
# Test brute force protection
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"wrong"}' \
  # Run 10 times - should be blocked after 5

# Test JWT expiration
# Token should fail after 24 hours
```

---

## Compliance Standards

Your system should meet:
- ✅ OWASP Top 10
- ✅ GDPR (if user data involved)
- ✅ Data Protection Standards
- ✅ PCI-DSS (if handling payments)

---

## Additional Resources

- OWASP Security Checklist: https://owasp.org/www-project-web-security-testing-guide/
- Node.js Security Best Practices: https://nodejs.org/en/docs/guides/security/
- JWT Security: https://tools.ietf.org/html/rfc8725

---

## Questions?

This should be priority #1 before deploying to production!
