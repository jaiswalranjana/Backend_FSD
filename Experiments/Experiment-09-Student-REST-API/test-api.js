/**
 * Automated end-to-end CRUD and validation test suite for Experiment 9 Student REST API.
 * Uses the configured MongoDB instance and cleans up its own test document.
 */

require('dotenv').config();
const assert = require('assert');
const mongoose = require('mongoose');
const { connectDB } = require('./config/db');
const Student = require('./models/Student');
const { createApp } = require('./server');

async function runTests() {
  await connectDB();
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  const testEmail = 'test.exp09@example.edu';

  try {
    await Student.deleteMany({ email: testEmail });

    // Health check
    const health = await fetch(`${base}/health`);
    assert.strictEqual(health.status, 200);
    console.log('PASS: GET /health -> 200 connected');

    // Validation error (missing fields)
    const invalid = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'A' }),
    });
    assert.strictEqual(invalid.status, 400);
    console.log('PASS: POST /students (invalid payload) -> 400 Validation Error');

    // Create student
    const createRes = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Student Exp09',
        rollNumber: '25CS909',
        email: testEmail,
        age: 20,
        branch: 'cse',
        semester: 3,
      }),
    });
    assert.strictEqual(createRes.status, 201);
    const created = (await createRes.json()).data;
    assert.strictEqual(created.branch, 'CSE');
    console.log(`PASS: POST /students -> 201 (id=${created._id})`);

    // Duplicate email -> 409
    const dupRes = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Duplicate Student',
        email: testEmail,
        age: 21,
        branch: 'IT',
      }),
    });
    assert.strictEqual(dupRes.status, 409);
    console.log('PASS: POST /students (duplicate email) -> 409 Conflict');

    // GET all
    const listRes = await fetch(`${base}/students?branch=CSE`);
    assert.strictEqual(listRes.status, 200);
    const listJson = await listRes.json();
    assert.ok(listJson.data.some((s) => s._id === created._id));
    console.log('PASS: GET /students?branch=CSE -> 200 includes created student');

    // GET invalid id -> 400
    const badId = await fetch(`${base}/students/not-an-object-id`);
    assert.strictEqual(badId.status, 400);
    console.log('PASS: GET /students/not-an-object-id -> 400 Invalid ID');

    // PUT update
    const putRes = await fetch(`${base}/students/${created._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ age: 21, semester: 4 }),
    });
    assert.strictEqual(putRes.status, 200);
    const updated = (await putRes.json()).data;
    assert.strictEqual(updated.age, 21);
    assert.strictEqual(updated.semester, 4);
    console.log('PASS: PUT /students/:id -> 200 (age=21, semester=4)');

    // DELETE
    const delRes = await fetch(`${base}/students/${created._id}`, { method: 'DELETE' });
    assert.strictEqual(delRes.status, 200);
    console.log('PASS: DELETE /students/:id -> 200');

    // Confirm deleted -> 404
    const afterDel = await fetch(`${base}/students/${created._id}`);
    assert.strictEqual(afterDel.status, 404);
    console.log('PASS: GET /students/:id after delete -> 404');

    console.log('\nAll Experiment 9 Student REST API tests passed!');
  } finally {
    await Student.deleteMany({ email: testEmail });
    server.close();
    await mongoose.connection.close();
  }
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
