/**
 * MongoDB connection helper
 * - Reads MONGODB_URI (falls back to a local dev URI)
 * - Exits process if connection fails so deployments fail-fast
 *
 * Notes:
 *  - In production use a managed MongoDB (Atlas). Locally, make sure mongod is running
 */
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/resume-builder';

    console.log('🔌 Connecting to MongoDB...');
    const conn = await mongoose.connect(mongoUri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('\nSet MONGODB_URI or start local MongoDB at mongodb://localhost:27017/resume-builder');
    process.exit(1);
  }
};

module.exports = connectDB;
