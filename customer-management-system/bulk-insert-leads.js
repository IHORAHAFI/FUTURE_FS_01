// Bulk Insert Leads Script
// This script allows you to insert multiple leads at once

const http = require('http');

// Your JWT token (you need to get this by logging in)
// For testing, we'll create test users
const JWT_SECRET = 'mysecretkey';

// Sample leads to insert
const LEADS_TO_INSERT = [
  {
    name: "Alice Johnson",
    email: "alice@techcorp.com",
    phone: "555-0001",
    location: "New York",
    company: "Tech Corp",
    source: "website",
    status: "new"
  },
  {
    name: "Bob Smith",
    email: "bob@startupinc.com",
    phone: "555-0002",
    location: "San Francisco",
    company: "StartUp Inc",
    source: "email",
    status: "contacted"
  },
  {
    name: "Carol White",
    email: "carol@enterprise.com",
    phone: "555-0003",
    location: "Chicago",
    company: "Enterprise Ltd",
    source: "phone",
    status: "new"
  },
  {
    name: "David Brown",
    email: "david@growth.com",
    phone: "555-0004",
    location: "Austin",
    company: "Growth Co",
    source: "referral",
    status: "contacted"
  },
  {
    name: "Eve Davis",
    email: "eve@innovation.com",
    phone: "555-0005",
    location: "Seattle",
    company: "Innovation Labs",
    source: "website",
    status: "converted"
  }
];

function makeRequest(method, path, body, token) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({
            statusCode: res.statusCode,
            body: data ? JSON.parse(data) : null
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            body: data
          });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function bulkInsertLeads() {
  console.log('\n🚀 Bulk Lead Insert Script');
  console.log('='.repeat(50));

  try {
    // Step 1: Register new user for this operation
    console.log('\n1️⃣  Registering test user...');
    const testUsername = `bulkuser${Date.now()}`;
    const testPassword = 'password123';

    const registerRes = await makeRequest('POST', '/api/register', {
      username: testUsername,
      password: testPassword
    });

    if (registerRes.statusCode !== 201) {
      console.log('   ❌ Registration failed:', registerRes.body);
      return;
    }
    console.log('   ✅ User registered:', testUsername);

    // Step 2: Login to get token
    console.log('\n2️⃣  Logging in...');
    const loginRes = await makeRequest('POST', '/api/login', {
      username: testUsername,
      password: testPassword
    });

    if (loginRes.statusCode !== 200 || !loginRes.body.token) {
      console.log('   ❌ Login failed:', loginRes.body);
      return;
    }
    const token = loginRes.body.token;
    console.log('   ✅ Login successful');
    console.log('   🔐 Token:', token.substring(0, 20) + '...');

    // Step 3: Insert leads
    console.log(`\n3️⃣  Inserting ${LEADS_TO_INSERT.length} leads...`);
    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < LEADS_TO_INSERT.length; i++) {
      const lead = LEADS_TO_INSERT[i];
      console.log(`\n   Lead ${i + 1}/${LEADS_TO_INSERT.length}: ${lead.name}`);

      try {
        const response = await makeRequest('POST', '/api/leads', lead, token);

        if (response.statusCode === 201) {
          console.log(`   ✅ Successfully inserted: ${lead.email}`);
          successCount++;
        } else {
          console.log(`   ❌ Failed (${response.statusCode}):`, response.body?.error);
          failCount++;
        }
      } catch (err) {
        console.log(`   ❌ Error: ${err.message}`);
        failCount++;
      }
    }

    // Summary
    console.log('\n' + '='.repeat(50));
    console.log('📊 Summary:');
    console.log(`   ✅ Inserted: ${successCount} leads`);
    console.log(`   ❌ Failed: ${failCount} leads`);
    console.log(`   📊 Total: ${LEADS_TO_INSERT.length} leads`);
    console.log('\n✅ Bulk insert complete!');
    console.log('\nYou can now:');
    console.log('1. Login to http://localhost:3000');
    console.log(`2. Username: ${testUsername}`);
    console.log(`3. Password: ${testPassword}`);
    console.log('4. Go to "Leads" section to see all inserted leads');
    console.log('\n');

  } catch (error) {
    console.error('❌ Bulk insert failed:', error.message);
  }
}

// Run the script
bulkInsertLeads();
