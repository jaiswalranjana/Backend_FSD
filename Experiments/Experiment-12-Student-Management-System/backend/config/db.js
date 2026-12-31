const mongoose = require('mongoose');

async function connectDB(uri) {
  const mongoUri = uri || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/smsDB';
  const conn = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
  });
  console.log(`[SMS DB] Connected to ${conn.connection.host}/${conn.connection.name}`);
  return conn;
}

module.exports = { connectDB };
