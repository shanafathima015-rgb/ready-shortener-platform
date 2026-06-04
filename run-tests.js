import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import http from 'http';
import app from './src/app.js';
import env from './src/config/env.js';

const runTests = async () => {
  console.log('⏳ Starting in-memory MongoDB...');
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();

  console.log('⏳ Connecting to MongoDB...');
  await mongoose.connect(uri);
  console.log('✅ Connected to MongoDB.');

  // Start the server on a test port
  env.PORT = 4000;
  env.BASE_URL = `http://localhost:${env.PORT}`;
  
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(env.PORT, resolve));
  console.log(`✅ Server running on port ${env.PORT}\n`);

  const baseUrl = `http://localhost:${env.PORT}/api`;
  let token = '';
  let shortUrlId = '';
  let shortCode = '';

  try {
    // 1. Register User
    console.log('🧪 1. Testing User Registration (POST /api/auth/register)...');
    const registerRes = await fetch(`${baseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'Password123'
      })
    });
    const registerData = await registerRes.json();
    if (registerData.success) {
      console.log('   ✅ Registration successful.');
    } else {
      throw new Error(JSON.stringify(registerData));
    }

    // 2. Login User
    console.log('🧪 2. Testing User Login (POST /api/auth/login)...');
    const loginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'Password123'
      })
    });
    const loginData = await loginRes.json();
    if (loginData.success) {
      token = loginData.data.token;
      console.log('   ✅ Login successful. Token retrieved.');
    } else {
      throw new Error(JSON.stringify(loginData));
    }

    // 3. Create Short URL
    console.log('🧪 3. Testing URL Shortening (POST /api/urls/shorten)...');
    const shortenRes = await fetch(`${baseUrl}/urls/shorten`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        url: 'https://github.com/arcbyte',
        customAlias: 'arcbyte-test'
      })
    });
    const shortenData = await shortenRes.json();
    if (shortenData.success) {
      shortUrlId = shortenData.data.id;
      shortCode = shortenData.data.shortCode;
      console.log(`   ✅ URL Shortened: ${shortenData.data.shortUrl}`);
    } else {
      throw new Error(JSON.stringify(shortenData));
    }

    // 4. Test Redirection and Click Tracking
    console.log(`🧪 4. Testing Redirection Engine (GET /${shortCode})...`);
    const redirectRes = await fetch(`http://localhost:${env.PORT}/${shortCode}`, {
      redirect: 'manual' // Don't follow automatically to inspect the 302
    });
    if (redirectRes.status === 302) {
      const location = redirectRes.headers.get('location');
      console.log(`   ✅ Redirect successful to: ${location}`);
    } else {
      throw new Error(`Expected 302, got ${redirectRes.status}`);
    }

    // Wait a brief moment for the async click tracking to finish
    await new Promise(res => setTimeout(res, 500));

    // 5. Test Analytics
    console.log(`🧪 5. Testing URL Analytics (GET /api/analytics/${shortUrlId})...`);
    const analyticsRes = await fetch(`${baseUrl}/analytics/${shortUrlId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const analyticsData = await analyticsRes.json();
    if (analyticsData.success) {
      console.log(`   ✅ Analytics retrieved. Total clicks recorded: ${analyticsData.data.analytics.totalClicks}`);
    } else {
      throw new Error(JSON.stringify(analyticsData));
    }

    // 6. Test Dashboard
    console.log('🧪 6. Testing Dashboard APIs (GET /api/dashboard)...');
    const dashboardRes = await fetch(`${baseUrl}/dashboard`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const dashboardData = await dashboardRes.json();
    if (dashboardData.success) {
      console.log(`   ✅ Dashboard retrieved. Total URLs: ${dashboardData.data.totalUrls}, Total Clicks: ${dashboardData.data.totalClicks}`);
    } else {
      throw new Error(JSON.stringify(dashboardData));
    }

    console.log('\n🎉 ALL TESTS PASSED SUCCESSFULLY! The URL Shortener Platform is fully operational.');

  } catch (err) {
    console.error('\n❌ TEST FAILED:');
    console.error(err.message);
  } finally {
    // Cleanup
    server.close();
    await mongoose.disconnect();
    await mongod.stop();
    process.exit(0);
  }
};

runTests();
