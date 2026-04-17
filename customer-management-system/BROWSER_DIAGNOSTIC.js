// Quick Diagnostics Script - Run this in browser console
// Copy and paste this entire script into F12 > Console

console.log('%c🔍 VividCRM Frontend Diagnostic Tool', 'color: cyan; font-size: 14px; font-weight: bold');
console.log('%c================================================', 'color: cyan');

// 1. Check if token exists
console.log('\n1️⃣ Authentication Status:');
const token = localStorage.getItem('token');
const username = localStorage.getItem('username');
console.log('   Token exists:', !!token);
console.log('   Username:', username || 'None');
if (token) {
  console.log('   Token (first 20 chars):', token.substring(0, 20) + '...');
}

// 2. Check current hash
console.log('\n2️⃣ Current URL:');
console.log('   Full URL:', window.location.href);
console.log('   Hash:', window.location.hash || '(empty)');

// 3. Test API connection
console.log('\n3️⃣ Testing Backend Connection...');
fetch('http://localhost:5000')
  .then(r => r.json())
  .then(data => {
    console.log('   ✅ Backend is running');
    console.log('   Message:', data.message);
  })
  .catch(e => {
    console.log('   ❌ Cannot connect to backend at http://localhost:5000');
    console.log('   Error:', e.message);
  });

// 4. Test registration endpoint
console.log('\n4️⃣ Testing Registration Endpoint...');
const testPayload = {
  username: 'test' + Date.now(),
  password: 'password123'
};
fetch('http://localhost:5000/api/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(testPayload)
})
  .then(r => {
    console.log('   Status:', r.status);
    return r.json();
  })
  .then(data => {
    if (data.message) {
      console.log('   ✅ Registration endpoint working');
      console.log('   Response:', data.message);
    } else {
      console.log('   ⚠️ Error:', data.error);
    }
  })
  .catch(e => console.log('   ❌ Error:', e.message));

// 5. Check localStorage
console.log('\n5️⃣ LocalStorage Contents:');
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  const value = localStorage.getItem(key);
  console.log(`   ${key}: ${value.substring(0, 50)}${value.length > 50 ? '...' : ''}`);
}

console.log('\n%c================================================', 'color: cyan');
console.log('%cDiagnostics complete! Check the output above.', 'color: green');
