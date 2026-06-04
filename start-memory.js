import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import http from 'http';
import app from './src/app.js';
import env from './src/config/env.js';

const startServer = async () => {
  console.log('⏳ Starting in-memory MongoDB...');
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();

  console.log('⏳ Connecting to MongoDB...');
  await mongoose.connect(uri);
  console.log('✅ Connected to MongoDB.');

  env.PORT = 3000;
  env.BASE_URL = `http://localhost:${env.PORT}`;
  
  const server = http.createServer(app);
  server.listen(env.PORT, () => {
    console.log(`\n🚀 Server running on port ${env.PORT}`);
    console.log(`📄 Swagger API Docs: http://localhost:${env.PORT}/api-docs`);
    console.log(`❤️  Health Check: http://localhost:${env.PORT}/api/health\n`);
  });
};

startServer();
