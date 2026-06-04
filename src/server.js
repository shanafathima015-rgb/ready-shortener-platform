import app from './app.js';
import connectDB from './config/db.js';
import env from './config/env.js';

/**
 * Start the server
 * 1. Connect to MongoDB
 * 2. Start Express on configured port
 */
const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Start server
    app.listen(env.PORT, () => {
      console.log(`\n🚀 Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
      console.log(`📄 API Docs: http://localhost:${env.PORT}/api-docs`);
      console.log(`❤️  Health:   http://localhost:${env.PORT}/api/health\n`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
