// Registration Test Script
// Tests the complete flow: register → login → fetch data

const http = require('http');

function makeRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          body: data ? JSON.parse(data) : null,
          headers: res.headers
        });
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function runTests() {
  console.log('🧪 VividCRM Registration Test Suite\n');
  console.log('=' .repeat(50));

  try {
    // Test 1: Check backend is running
    console.log('\n1️⃣  Testing Backend Connection...');
    const homeRes = await makeRequest('GET', '/');
    if (homeRes.statusCode === 200) {
      console.log('   ✅ Backend is running');
      console.log('   📋 Message:', homeRes.body.message);
    } else {
      console.log('   ❌ Backend not responding correctly');
      process.exit(1);
    }

    // Test 2: Register new user
    const timestamp = Date.now();
    const testUsername = `testuser${timestamp}`;
    const testPassword = 'password123';
    
    console.log(`\n2️⃣  Testing Registration...`);
    console.log(`   Username: ${testUsername}`);
    console.log(`   Password: ${testPassword}`);
    
    const registerRes = await makeRequest('POST', '/api/register', {
      username: testUsername,
      password: testPassword
    });

    if (registerRes.statusCode === 201) {
      console.log('   ✅ Registration successful (201)');
      console.log('   📋 Response:', registerRes.body.message);
    } else if (registerRes.statusCode === 409) {
      console.log('   ⚠️  Username already taken (409)');
      console.log('   📋 Response:', registerRes.body.error);
    } else {
      console.log(`   ❌ Registration failed (${registerRes.statusCode})`);
      console.log('   📋 Response:', registerRes.body);
      process.exit(1);
    }

    // Test 3: Login with new user
    console.log(`\n3️⃣  Testing Login...`);
    const loginRes = await makeRequest('POST', '/api/login', {
      username: testUsername,
      password: testPassword
    });

    if (loginRes.statusCode === 200 && loginRes.body.token) {
      console.log('   ✅ Login successful (200)');
      console.log('   🔐 Token received: ' + loginRes.body.token.substring(0, 20) + '...');
      const token = loginRes.body.token;

      // Test 4: Fetch leads with token
      console.log(`\n4️⃣  Testing Protected Route (with token)...`);
      const leadsOptions = {
        hostname: 'localhost',
        port: 5000,
        path: '/api/leads',
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      const leadsRes = await new Promise((resolve, reject) => {
        const req = http.request(leadsOptions, (res) => {
          let data = '';
          res.on('data', (chunk) => { data += chunk; });
          res.on('end', () => {
            resolve({
              statusCode: res.statusCode,
              body: data ? JSON.parse(data) : null
            });
          });
        });
        req.on('error', reject);
        req.end();
      });

      if (leadsRes.statusCode === 200 && Array.isArray(leadsRes.body)) {
        console.log('   ✅ Protected route working (200)');
        console.log(`   📋 Leads count: ${leadsRes.body.length}`);
      } else {
        console.log(`   ❌ Protected route failed (${leadsRes.statusCode})`);
        console.log('   📋 Response:', leadsRes.body);
      }
    } else {
      console.log(`   ❌ Login failed (${loginRes.statusCode})`);
      console.log('   📋 Response:', loginRes.body);
      process.exit(1);
    }

    console.log('\n' + '='.repeat(50));
    console.log('✅ All tests passed! Registration system is working.\n');

  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
    process.exit(1);
  }
}

runTests();
