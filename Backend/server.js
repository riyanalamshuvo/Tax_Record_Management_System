const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data file paths
const DATA_DIR = path.join(__dirname, 'data');
const TAXPAYERS_FILE = path.join(DATA_DIR, 'taxpayers.json');
const OFFICERS_FILE = path.join(DATA_DIR, 'officers.json');

// Ensure data directory and files exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(TAXPAYERS_FILE)) {
  fs.writeFileSync(TAXPAYERS_FILE, JSON.stringify([], null, 2));
}

if (!fs.existsSync(OFFICERS_FILE)) {
  fs.writeFileSync(OFFICERS_FILE, JSON.stringify([], null, 2));
}

// Helper functions
function readData(file) {
  try {
    const data = fs.readFileSync(file, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeData(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function generateTIN() {
  const taxpayers = readData(TAXPAYERS_FILE);
  const maxTIN = taxpayers.reduce((max, t) => Math.max(max, parseInt(t.tin) || 0), 4999);
  return (maxTIN + 1).toString();
}

function generateEmployeeId() {
  const officers = readData(OFFICERS_FILE);
  const maxId = officers.reduce((max, o) => Math.max(max, parseInt(o.employeeId) || 0), 1000);
  return (maxId + 1).toString();
}

// =====================
// TAXPAYER ROUTES
// =====================

// Register Taxpayer
app.post('/api/taxpayers/register', (req, res) => {
  try {
    const taxpayers = readData(TAXPAYERS_FILE);
    const { username, password, firstName, lastName, gender, dateOfBirth, address, taxZone, phones } = req.body;

    // Check if username already exists
    if (taxpayers.find(t => t.username === username)) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const newTaxpayer = {
      tin: generateTIN(),
      username,
      password, // In production, this should be hashed!
      firstName,
      lastName,
      gender,
      dateOfBirth,
      address,
      taxZone,
      phones,
      createdAt: new Date().toISOString()
    };

    taxpayers.push(newTaxpayer);
    writeData(TAXPAYERS_FILE, taxpayers);

    res.status(201).json({ 
      message: 'Taxpayer registered successfully', 
      tin: newTaxpayer.tin,
      user: { ...newTaxpayer, password: undefined }
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login Taxpayer
app.post('/api/taxpayers/login', (req, res) => {
  try {
    const taxpayers = readData(TAXPAYERS_FILE);
    const { tin, password } = req.body;

    const taxpayer = taxpayers.find(t => t.tin === tin && t.password === password);

    if (!taxpayer) {
      return res.status(401).json({ error: 'Invalid TIN or password' });
    }

    res.json({ 
      message: 'Login successful',
      user: { ...taxpayer, password: undefined },
      role: 'taxpayer'
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get all taxpayers (for testing)
app.get('/api/taxpayers', (req, res) => {
  const taxpayers = readData(TAXPAYERS_FILE);
  res.json(taxpayers.map(t => ({ ...t, password: undefined })));
});

// =====================
// OFFICER ROUTES
// =====================

// Register Officer
app.post('/api/officers/register', (req, res) => {
  try {
    const officers = readData(OFFICERS_FILE);
    const { firstName, lastName, rank, branch, address, password } = req.body;

    const newOfficer = {
      employeeId: generateEmployeeId(),
      firstName,
      lastName,
      rank,
      branch,
      address,
      password, // In production, this should be hashed!
      status: 'pending_approval',
      createdAt: new Date().toISOString()
    };

    officers.push(newOfficer);
    writeData(OFFICERS_FILE, officers);

    res.status(201).json({ 
      message: 'Officer registered successfully. Pending approval from Commissioner.', 
      employeeId: newOfficer.employeeId,
      user: { ...newOfficer, password: undefined }
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login Officer
app.post('/api/officers/login', (req, res) => {
  try {
    const officers = readData(OFFICERS_FILE);
    const { employeeId, password } = req.body;

    const officer = officers.find(o => o.employeeId === employeeId && o.password === password);

    if (!officer) {
      return res.status(401).json({ error: 'Invalid Employee ID or password' });
    }

    res.json({ 
      message: 'Login successful',
      user: { ...officer, password: undefined },
      role: 'officer'
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get all officers (for testing)
app.get('/api/officers', (req, res) => {
  const officers = readData(OFFICERS_FILE);
  res.json(officers.map(o => ({ ...o, password: undefined })));
});

// =====================
// SERVER START
// =====================

app.listen(PORT, () => {
  console.log(`\n🚀 Tax Backend Server running on http://localhost:${PORT}`);
  console.log(`\n📁 Data stored in: ${DATA_DIR}`);
  console.log(`\n📋 Available endpoints:`);
  console.log(`   POST /api/taxpayers/register - Register a new taxpayer`);
  console.log(`   POST /api/taxpayers/login    - Login as taxpayer`);
  console.log(`   GET  /api/taxpayers          - List all taxpayers`);
  console.log(`   POST /api/officers/register  - Register a new officer`);
  console.log(`   POST /api/officers/login     - Login as officer`);
  console.log(`   GET  /api/officers           - List all officers\n`);
});
