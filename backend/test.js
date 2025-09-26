#!/usr/bin/env node

const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:4000';

async function runTests() {
  console.log('🧪 Running Reddit Scraper API Tests...\n');

  try {
    // Test 1: Basic health check
    console.log('1️⃣ Testing basic endpoint...');
    const basicRes = await fetch(`${BASE_URL}/`);
    const basicData = await basicRes.json();
    console.log('✅ Basic endpoint:', basicData.message);
    console.log('');

    // Test 2: System info endpoint
    console.log('2️⃣ Testing system info endpoint...');
    const testRes = await fetch(`${BASE_URL}/test`);
    const testData = await testRes.json();
    console.log('✅ System Info:');
    console.log(`   Hostname: ${testData.hostname}`);
    console.log(`   Platform: ${testData.platform}`);
    console.log(`   Node Version: ${testData.nodeVersion}`);
    console.log(`   Memory Used: ${testData.memory.used}`);
    console.log(`   Has Reddit Credentials: ${testData.environment.hasRedditCredentials ? '✅' : '❌'}`);
    console.log('');

    // Test 3: Reddit endpoint
    console.log('3️⃣ Testing Reddit endpoint...');
    const redditRes = await fetch(`${BASE_URL}/reddit/javascript`);
    const redditData = await redditRes.json();
    
    if (redditData.error) {
      console.log('❌ Reddit endpoint error:', redditData.error);
      console.log('   Details:', redditData.details);
    } else {
      console.log('✅ Reddit endpoint working!');
      console.log(`   Found ${redditData.count} posts for keyword: ${redditData.keyword}`);
      console.log(`   Sample post: "${redditData.posts[0]?.title || 'No posts'}"`);
    }
    console.log('');

    console.log('🎉 All tests completed!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n💡 Make sure the server is running with: npm start');
    process.exit(1);
  }
}

// Check if server is running
async function checkServer() {
  try {
    await fetch(BASE_URL);
    return true;
  } catch {
    return false;
  }
}

// Main execution
(async () => {
  const serverRunning = await checkServer();
  
  if (!serverRunning) {
    console.log('❌ Server is not running on http://localhost:4000');
    console.log('💡 Start the server first with: npm start');
    process.exit(1);
  }
  
  await runTests();
})();
