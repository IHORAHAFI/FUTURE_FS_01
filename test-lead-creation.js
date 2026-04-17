const http = require('http');

function makeRequest(method, path, body = null, token = null) {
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

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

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
  console.log('🧪 Lead Creation Test Suite\n');
  console.log('==================================================\n');

  try {
    // Step 1: Login to get token
    console.log('1️⃣ Testing Login...');
    const loginRes = await makeRequest('POST', '/api/login', {
      username: 'admin',
      password: 'admin123'
    });

    if (loginRes.statusCode !== 200) {
      console.log('❌ Login failed');
      console.log('Response:', loginRes.body);
      return;
    }

    const token = loginRes.body.token;
    console.log('✅ Login successful (200)');
    console.log(`🔐 Token received: ${token.substring(0, 30)}...\n`);

    // Step 2: Test lead creation with valid data
    console.log('2️⃣ Testing Lead Creation (valid data)...');
    const leadRes = await makeRequest('POST', '/api/leads', {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '555-1234',
      company: 'Acme Corp',
      source: 'website',
      status: 'new'
    }, token);

    if (leadRes.statusCode !== 201) {
      console.log('❌ Lead creation failed');
      console.log('Status:', leadRes.statusCode);
      console.log('Response:', leadRes.body);
      return;
    }

    console.log('✅ Lead created successfully (201)');
    console.log('Lead ID:', leadRes.body._id);
    console.log('Lead Name:', leadRes.body.name);
    console.log('Lead Email:', leadRes.body.email + '\n');

    // Step 3: Test lead creation without email (should fail)
    console.log('3️⃣ Testing Lead Creation (missing email - should fail)...');
    const leadRes2 = await makeRequest('POST', '/api/leads', {
      name: 'Jane Smith',
      phone: '555-5678',
      company: 'Tech Inc'
    }, token);

    if (leadRes2.statusCode !== 400) {
      console.log('❌ Expected error was not returned');
      console.log('Status:', leadRes2.statusCode);
      return;
    }

    console.log('✅ Correct error returned (400)');
    console.log('Error message:', leadRes2.body.error + '\n');

    // Step 4: Test fetching all leads
    console.log('4️⃣ Testing Get All Leads...');
    const leadsRes = await makeRequest('GET', '/api/leads', null, token);

    if (leadsRes.statusCode !== 200) {
      console.log('❌ Failed to fetch leads');
      console.log('Response:', leadsRes.body);
      return;
    }

    console.log('✅ Leads fetched successfully (200)');
    console.log(`📋 Total leads in database: ${leadsRes.body.length}\n`);

    console.log('==================================================');
    console.log('✅ All tests passed! Lead creation is working correctly.');
  } catch (err) {
    console.error('❌ Test error:', err.message);
  }
}

runTests();
