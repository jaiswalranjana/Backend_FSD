/**
 * Automated verification script for Experiment 5 HTTP Routing.
 */

const assert = require('assert');
const { createServer } = require('./server');

async function runTests() {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    // GET all
    const listRes = await fetch(`${base}/students`);
    assert.strictEqual(listRes.status, 200);
    const listJson = await listRes.json();
    assert.strictEqual(listJson.count, 2);
    console.log('PASS: GET /students -> 200 (2 records)');

    // POST valid
    const postRes = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Neha Rao', branch: 'cse', age: 22 }),
    });
    assert.strictEqual(postRes.status, 201);
    const created = (await postRes.json()).data;
    assert.strictEqual(created.branch, 'CSE');
    console.log(`PASS: POST /students -> 201 (created id=${created.id})`);

    // POST malformed JSON
    const badJsonRes = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json',
    });
    assert.strictEqual(badJsonRes.status, 400);
    console.log('PASS: POST /students (malformed JSON) -> 400');

    // GET single
    const getOneRes = await fetch(`${base}/students/${created.id}`);
    assert.strictEqual(getOneRes.status, 200);
    console.log(`PASS: GET /students/${created.id} -> 200`);

    // PUT update
    const putRes = await fetch(`${base}/students/${created.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ age: 23 }),
    });
    assert.strictEqual(putRes.status, 200);
    assert.strictEqual((await putRes.json()).data.age, 23);
    console.log(`PASS: PUT /students/${created.id} -> 200 (age updated to 23)`);

    // DELETE
    const delRes = await fetch(`${base}/students/${created.id}`, { method: 'DELETE' });
    assert.strictEqual(delRes.status, 200);
    console.log(`PASS: DELETE /students/${created.id} -> 200`);

    // GET deleted -> 404
    const missingRes = await fetch(`${base}/students/${created.id}`);
    assert.strictEqual(missingRes.status, 404);
    console.log(`PASS: GET /students/${created.id} after delete -> 404`);

    // Method not allowed -> 405
    const methodRes = await fetch(`${base}/students`, { method: 'DELETE' });
    assert.strictEqual(methodRes.status, 405);
    console.log('PASS: DELETE /students -> 405 Method Not Allowed');

    console.log('\nAll Experiment 5 HTTP routing checks passed!');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
