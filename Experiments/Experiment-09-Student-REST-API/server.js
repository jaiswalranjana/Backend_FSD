/**
 * Experiment 9: Student REST API (Express + MongoDB + Mongoose)
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { connectDB } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const PORT = Number(process.env.PORT) || 5001;

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  app.get('/', (_req, res) => {
    res.json({
      service: 'Experiment 09: Student REST API',
      endpoints: [
        'GET    /health',
        'POST   /students',
        'GET    /students',
        'GET    /students/:id',
        'PUT    /students/:id',
        'DELETE /students/:id',
      ],
    });
  });

  app.get('/health', (_req, res) => {
    const dbReady = mongoose.connection.readyState === 1;
    res.status(dbReady ? 200 : 503).json({
      status: dbReady ? 'ok' : 'degraded',
      database: dbReady ? 'connected' : 'disconnected',
    });
  });

  app.use('/students', studentRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

async function startServer() {
  try {
    await connectDB();
    const app = createApp();
    const server = app.listen(PORT, () => {
      console.log(`Student REST API running at http://localhost:${PORT}`);
    });

    const shutdown = async () => {
      console.log('\nShutting down Student REST API...');
      server.close(async () => {
        await mongoose.connection.close();
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('[STARTUP ERROR]', err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { createApp };
