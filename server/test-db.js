/**
 * Quick connectivity smoke test for local MongoDB.
 * Runs a connect -> listCollections -> close cycle and prints guidance on failure.
 */
const mongoose = require('mongoose');

const testConnection = async () => {
  try {
    const mongoUri = 'mongodb://127.0.0.1:27017/resume-builder';
    console.log('Attempting to connect to MongoDB...');
    const conn = await mongoose.connect(mongoUri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
    
    // Test a simple operation
    const collections = await conn.connection.db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    await mongoose.connection.close();
    console.log('✅ Connection test successful!');
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('\nTo fix this:');
    console.log('1. Install MongoDB: https://www.mongodb.com/try/download/community');
    console.log('2. Start MongoDB service');
    console.log('3. Or use MongoDB Atlas (cloud) and update MONGODB_URI');
  }
};

testConnection();
