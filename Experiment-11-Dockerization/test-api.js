/**
 * Automated CRUD smoke test for Experiment 11 Dockerized API.
 * Requires the server to be running on API_URL (default http://127.0.0.1:5002).
 */

const assert = require('assert');

const API_URL = (process.env.API_URL || 'http://127.0.0.1:5002').replace(/\/+$/, '');

async function run() {
  const health = await fetch(`${API_URL}/health`);
  assert.strictEqual(health.status, 200, 'Expected /health to return 200');
  const healthJson = await health.json();
  assert.strictEqual(healthJson.database, 'connected');
  console.log('PASS: GET /health -> connected');

  const email = `smoke.exp11.${Date.now()}@example.edu`;
  const createRes = await fetch(`${API_URL}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Docker Smoke Test', email, age: 21, branch: 'CSE' }),
  });
  assert.strictEqual(createRes.status, 201, 'Expected POST /students to return 201');
  const created = (await createRes.json()).data;
  console.log(`PASS: POST /students -> 201 (${created._id})`);

  const listRes = await fetch(`${API_URL}/students`);
  assert.strictEqual(listRes.status, 200);
  const listJson = await listRes.json();
  assert.ok(listJson.data.some((s) => s._id === created._id));
  console.log('PASS: GET /students -> includes created record');

  const delRes = await fetch(`${API_URL}/students/${created._id}`, { method: 'DELETE' });
  assert.strictEqual(delRes.status, 200);
  console.log('PASS: DELETE /students/:id -> 200');

  console.log('\nAll Experiment 11 smoke tests passed!');
}

run().catch((err) => {
  console.error('SMOKE TEST FAILED:', err.message);
  process.exit(1);
});
