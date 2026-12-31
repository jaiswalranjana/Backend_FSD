/**
 * Experiment 11: Dockerized Node.js + Express + MongoDB Student API
 */

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Student = require('./models/Student');

const PORT = Number(process.env.PORT) || 5002;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB_docker';

const app = express();
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    service: 'Experiment 11: Dockerized Node.js + MongoDB API',
    status: 'running',
    environment: process.env.NODE_ENV || 'development',
    endpoints: ['GET /health', 'GET /students', 'POST /students', 'DELETE /students/:id'],
  });
});

app.get('/health', (_req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    status: connected ? 'ok' : 'unavailable',
    database: connected ? 'connected' : 'disconnected',
  });
});

app.get('/students', async (_req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ count: students.length, data: students });
  } catch (err) {
    next(err);
  }
});

app.post('/students', async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: 'Student created', data: student });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Student email already exists.' });
    }
    next(err);
  }
});

app.delete('/students/:id', async (req, res, next) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Student not found.' });
    res.json({ message: 'Student deleted', data: deleted });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }
    next(err);
  }
});

app.use((err, _req, res, _next) => {
  console.error('[ERROR]', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log(`[DB] Connected to ${mongoose.connection.host}/${mongoose.connection.name}`);
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server listening on http://0.0.0.0:${PORT}`);
    });
  } catch (err) {
    console.error('[STARTUP ERROR]', err.message);
    process.exit(1);
  }
}

start();
