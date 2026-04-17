// This simulates the exact frontend registration flow
const http = require('http');

function makeRequest(username, password) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          body: data ? JSON.parse(data) : null
        });
      });
    });

    req.on('error', reject);
    req.write(JSON.stringify({ username, password }));
    req.end();
  });
}

async function testFrontendRegistration() {
  console.log('🧪 Testing Frontend Registration Flow\n');
  console.log('=====================================\n');

  const testCases = [
    { username: 'TestUser' + Date.now(), password: 'Test1234Test', name: 'Case 1: Fresh user' },
    { username: 'ab', password: 'Test1234Test', name: 'Case 2: Username too short (should fail)' },
    { username: 'TestUser' + (Date.now() + 1), password: 'Test', name: 'Case 3: Password too short (should fail)' },
  ];

  for (const testCase of testCases) {
    console.log(`\n${testCase.name}`);
    console.log('---');
    console.log(`Username: ${testCase.username}`);
    console.log(`Password: ${testCase.password} (${testCase.password.length} chars)`);

    try {
      const result = await makeRequest(testCase.username, testCase.password);
      console.log(`Status: ${result.statusCode}`);
      console.log(`Response:`, JSON.stringify(result.body, null, 2));
    } catch (err) {
      if (err.code === 'ECONNREFUSED') {
        console.log(`❌ Connection refused - Backend not running on port 5000`);
        return;
      } else {
        console.log(`❌ Error:`, err.message);
      }
    }
  }

  console.log('\n=====================================');
  console.log('✅ Test completed');
}

testFrontendRegistration().catch(console.error);
