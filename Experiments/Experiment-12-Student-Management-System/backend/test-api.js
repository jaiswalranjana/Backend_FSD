/**
 * Automated end-to-end API tests for SMS Backend.
 */

process.env.NODE_ENV = 'test';
require('dotenv').config();
const assert = require('assert');
const mongoose = require('mongoose');
const { connectDB } = require('./config/db');
const { Student } = require('./models/Student');
const { createApp } = require('./server');

async function runTests() {
  await connectDB();
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}/api`;
  const testRoll = '25TEST999';

  try {
    await Student.deleteMany({ rollNumber: testRoll });

    const health = await fetch(`${base}/health`);
    assert.strictEqual(health.status, 200);
    console.log('PASS: GET /api/health -> 200');

    const createRes = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'SMS Test Student',
        rollNumber: testRoll,
        email: 'smstest@campus.edu',
        age: 20,
        branch: 'cse',
        semester: 3,
        phone: '9999999999',
      }),
    });
    assert.strictEqual(createRes.status, 201);
    const created = (await createRes.json()).data;
    assert.strictEqual(created.branch, 'CSE');
    console.log(`PASS: POST /api/students -> 201 (id=${created._id})`);

    const statsRes = await fetch(`${base}/students/stats`);
    assert.strictEqual(statsRes.status, 200);
    const stats = (await statsRes.json()).data;
    assert.ok(stats.total >= 1);
    console.log(`PASS: GET /api/students/stats -> 200 (total=${stats.total})`);

    const searchRes = await fetch(`${base}/students?search=ZZZZ_NO_MATCH&branch=ALL`);
    const searchJson = await searchRes.json();
    assert.strictEqual(searchRes.status, 200);
    assert.strictEqual(searchJson.count, 0);

    const searchRollRes = await fetch(`${base}/students?search=${testRoll}`);
    assert.strictEqual((await searchRollRes.json()).count, 1);
    console.log('PASS: GET /api/students?search=... -> filtering works');

    const updateRes = await fetch(`${base}/students/${created._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ age: 21, branch: 'AIML', semester: 4 }),
    });
    assert.strictEqual(updateRes.status, 200);
    const updated = (await updateRes.json()).data;
    assert.strictEqual(updated.age, 21);
    assert.strictEqual(updated.branch, 'AIML');
    console.log('PASS: PUT /api/students/:id -> 200 updated');

    const badBranch = await fetch(`${base}/students/${created._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ branch: 'INVALID_BRANCH' }),
    });
    assert.strictEqual(badBranch.status, 400);
    console.log('PASS: PUT invalid branch enum -> 400');

    const delRes = await fetch(`${base}/students/${created._id}`, { method: 'DELETE' });
    assert.strictEqual(delRes.status, 200);
    console.log('PASS: DELETE /api/students/:id -> 200');

    console.log('\nAll SMS backend API tests passed!');
  } finally {
    await Student.deleteMany({ rollNumber: testRoll });
    server.close();
    await mongoose.connection.close();
  }
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
