/**
 * Environment-driven MongoDB configuration for Experiment 7.
 */

require('dotenv').config();

module.exports = {
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017',
  DB_NAME: process.env.DB_NAME || 'studentDB',
  COLLECTION_NAME: process.env.COLLECTION_NAME || 'students',
};
