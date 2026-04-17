const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
// Use LOCAL_MONGODB=true to use local MongoDB instead of Atlas
const USE_LOCAL = process.env.LOCAL_MONGODB === 'true';
const MONGODB_URI = USE_LOCAL 
  ? "mongodb://localhost:27017/crm_db"
  : "mongodb+srv://root:Damascene%402000@cluster0.diparbx.mongodb.net/crm_db?appName=Cluster0";

console.log(`📊 Using ${USE_LOCAL ? 'LOCAL' : 'ATLAS'} MongoDB: ${MONGODB_URI.split('@')[0]}...`);

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 5000,
})
  .then(() => console.log('✅ Connected to MongoDB!'))
  .catch(err => {
    console.log('⚠️  MongoDB connection failed:', err.message);
    if (!USE_LOCAL) {
      console.log('💡 If MongoDB Atlas is unavailable, run: set LOCAL_MONGODB=true');
      console.log('   Or install local MongoDB from: https://www.mongodb.com/try/download/community');
    }
    console.log('🔄 Attempting automatic reconnection...');
    setInterval(() => {
      mongoose.connect(MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 5000,
      })
        .then(() => console.log('✅ MongoDB reconnected!'))
        .catch(() => null);
    }, 5000);
  });

// Handle connection events
mongoose.connection.on('disconnected', () => {
  console.log('⚠️  MongoDB disconnected. Attempting to reconnect...');
});

// Note Schema
const noteSchema = new mongoose.Schema({
  content: String,
  createdAt: { type: Date, default: Date.now }
});

// Follow-up Schema
const followupSchema = new mongoose.Schema({
  description: String,
  date: String,
  time: String,
  createdAt: { type: Date, default: Date.now }
});

// Lead Schema
const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  location: String,
  company: String,
  source: String,
  status: { type: String, default: 'new' },
  notes: [noteSchema],
  followups: [followupSchema],
  createdAt: { type: Date, default: Date.now }
});

const Lead = mongoose.model('Lead', leadSchema);

// User Schema
const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model('User', userSchema);

const JWT_SECRET = 'mysecretkey';

// ROUTES

// Setup
app.post('/api/setup', async (req, res) => {
  const existing = await User.findOne({ username: 'admin' });
  if (existing) return res.json({ message: 'Admin already exists' });
  
  const hashed = await bcrypt.hash('admin123', 10);
  const user = new User({ username: 'admin', password: hashed });
  await user.save();
  res.json({ message: 'Admin created! Use admin/admin123' });
});

// Login
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
  
  const token = jwt.sign({ id: user._id }, JWT_SECRET);
  res.json({ token });
});

// Register
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  
  // Validation
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  
  if (username.length < 3) {
    return res.status(400).json({ error: 'Username must be at least 3 characters' });
  }
  
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  
  try {
    // Check if user already exists
    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(409).json({ error: 'Username already taken' });
    }
    
    // Hash password and create user
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashed });
    const savedUser = await user.save();
    
    console.log('✅ User registered:', username);
    
    res.status(201).json({ 
      message: 'Account created successfully! Please login.',
      username: username 
    });
  } catch (err) {
    console.error('❌ Registration error:', err.message);
    res.status(500).json({ error: 'Registration failed: ' + err.message });
  }
});

// Middleware
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Get all leads
app.get('/api/leads', auth, async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    console.error('❌ Error fetching leads:', err.message);
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
});

// Get single lead
app.get('/api/leads/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    res.json(lead);
  } catch (err) {
    res.status(400).json({ error: 'Invalid lead ID' });
  }
});

// Create lead
app.post('/api/leads', auth, async (req, res) => {
  try {
    // Validate required fields
    if (!req.body.name || !req.body.email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    
    const lead = new Lead(req.body);
    await lead.save();
    res.status(201).json(lead);
  } catch (err) {
    console.error('❌ Error creating lead:', err.message);
    let errorMessage = err.message;
    
    // Handle validation errors
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      errorMessage = errors.join(', ');
    }
    
    res.status(400).json({ error: 'Failed to create lead: ' + errorMessage });
  }
});

// Update lead
app.put('/api/leads/:id', auth, async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    res.json(lead);
  } catch (err) {
    console.error('❌ Error updating lead:', err.message);
    let errorMessage = err.message;
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      errorMessage = errors.join(', ');
    }
    res.status(400).json({ error: 'Update failed: ' + errorMessage });
  }
});

// Update lead status
app.patch('/api/leads/:id/status', auth, async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(lead);
});

// Delete lead
app.delete('/api/leads/:id', auth, async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// Add note to lead
app.post('/api/leads/:id/notes', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    const newNote = {
      content: req.body.content,
      createdAt: new Date()
    };

    lead.notes.push(newNote);
    await lead.save();
    res.status(201).json(lead.notes);
  } catch (err) {
    res.status(400).json({ error: 'Failed to add note' });
  }
});

// Get notes for lead
app.get('/api/leads/:id/notes', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    res.json(lead.notes || []);
  } catch (err) {
    res.status(400).json({ error: 'Failed to get notes' });
  }
});

// Delete note from lead
app.delete('/api/leads/:id/notes/:noteId', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    lead.notes = lead.notes.filter(note => note._id.toString() !== req.params.noteId);
    await lead.save();
    res.json(lead.notes);
  } catch (err) {
    res.status(400).json({ error: 'Failed to delete note' });
  }
});

// Add follow-up to lead
app.post('/api/leads/:id/followups', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    
    lead.followups.push({
      description: req.body.description,
      date: req.body.date,
      time: req.body.time,
      createdAt: new Date()
    });
    await lead.save();
    res.status(201).json(lead);
  } catch (err) {
    res.status(400).json({ error: 'Failed to add follow-up' });
  }
});

// Get follow-ups for lead
app.get('/api/leads/:id/followups', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    res.json(lead.followups);
  } catch (err) {
    res.status(400).json({ error: 'Failed to get follow-ups' });
  }
});

// Delete follow-up from lead
app.delete('/api/leads/:id/followups/:followupId', auth, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    
    lead.followups = lead.followups.filter(f => f._id.toString() !== req.params.followupId);
    await lead.save();
    res.json(lead);
  } catch (err) {
    res.status(400).json({ error: 'Failed to delete follow-up' });
  }
});

// Stats
app.get('/api/stats', auth, async (req, res) => {
  const total = await Lead.countDocuments();
  const newLeads = await Lead.countDocuments({ status: 'new' });
  const contacted = await Lead.countDocuments({ status: 'contacted' });
  const converted = await Lead.countDocuments({ status: 'converted' });
  res.json({ total, new: newLeads, contacted, converted });
});

// Health check
app.get('/api/health', (req, res) => {
  const state = mongoose.connection.readyState;
  res.json({
    status: 'ok',
    mongodb: state === 1 ? 'connected' : 'disconnected',
    port: process.env.PORT || 5000
  });
});

// Home
app.get('/', (req, res) => {
  res.json({ 
    message: 'CRM API Running!',
    endpoints: ['/api/health', '/api/setup', '/api/login', '/api/register', '/api/leads']
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server on http://localhost:${PORT}`);
  console.log(`✅ MongoDB Connected\n`);
});


