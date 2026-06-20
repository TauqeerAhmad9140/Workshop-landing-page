const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.log('ℹ️  MONGO_URI not set — running without database persistence.');
    return false;
  }

  try {
    await mongoose.connect(uri);
    console.log('✅ MongoDB connected');
    return true;
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    console.log('ℹ️  Continuing without database persistence.');
    return false;
  }
}

module.exports = connectDB;
