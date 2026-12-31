/**
 * MongoDB connection helper using Mongoose.
 */

const mongoose = require('mongoose');

async function connectDB(uri) {
  const mongoUri = uri || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';

  const connection = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
  });

  console.log(`[DB] Connected to MongoDB: ${connection.connection.host}/${connection.connection.name}`);
  return connection;
}

module.exports = { connectDB };
