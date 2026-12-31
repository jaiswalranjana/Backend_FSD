/**
 * Experiment 12: Student Management System Backend Server
 * Production-ready Express + MongoDB + Mongoose REST API.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const { connectDB } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const PORT = Number(process.env.PORT) || 5000;

function parseCorsOrigins() {
  const raw = process.env.CORS_ORIGIN || '*';
  if (raw.trim() === '*') return '*';
  return raw.split(',').map((origin) => origin.trim()).filter(Boolean);
}

function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(
    cors({
      origin: parseCorsOrigins(),
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );
  app.use(express.json({ limit: '1mb' }));

  if (process.env.NODE_ENV !== 'test') {
    app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
  }

  app.get('/', (_req, res) => {
    res.json({
      service: 'Student Management System (SMS) API',
      version: '1.0.0',
      endpoints: [
        'GET    /api/health',
        'GET    /api/students',
        'GET    /api/students/stats',
        'GET    /api/students/:id',
        'POST   /api/students',
        'PUT    /api/students/:id',
        'DELETE /api/students/:id',
      ],
    });
  });

  app.get('/api/health', (_req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({
      status: connected ? 'ok' : 'degraded',
      database: connected ? 'connected' : 'disconnected',
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/students', studentRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

async function startServer() {
  try {
    await connectDB();
    const app = createApp();
    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`SMS Backend running on http://0.0.0.0:${PORT}`);
    });

    const shutdown = () => {
      console.log('\nGracefully shutting down SMS backend...');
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
