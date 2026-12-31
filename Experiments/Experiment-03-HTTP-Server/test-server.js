/**
 * Automated verification script for Experiment 3 HTTP Server.
 */

const assert = require('assert');
const http = require('http');
const { createServer } = require('./server');

function request(port, path, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port, path, method }, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: data }));
    });
    req.on('error', reject);
    req.end();
  });
}

async function runTests() {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const root = await request(port, '/');
    assert.strictEqual(root.statusCode, 200);
    assert.strictEqual(root.body, 'Hello World\n');
    assert.strictEqual(root.headers['x-course-code'], '25VA351');
    console.log('PASS: GET / -> 200 "Hello World" with custom headers');

    const headers = await request(port, '/headers');
    assert.strictEqual(headers.statusCode, 200);
    const headersJson = JSON.parse(headers.body);
    assert.ok(headersJson.requestHeaders);
    console.log('PASS: GET /headers -> 200 JSON headers payload');

    const info = await request(port, '/info');
    assert.strictEqual(info.statusCode, 200);
    assert.strictEqual(JSON.parse(info.body).method, 'GET');
    console.log('PASS: GET /info -> 200 JSON server info');

    const notFound = await request(port, '/unknown');
    assert.strictEqual(notFound.statusCode, 404);
    console.log('PASS: GET /unknown -> 404 Not Found');

    const methodNotAllowed = await request(port, '/', 'POST');
    assert.strictEqual(methodNotAllowed.statusCode, 405);
    assert.strictEqual(methodNotAllowed.headers.allow, 'GET, HEAD');
    console.log('PASS: POST / -> 405 Method Not Allowed');

    console.log('\nAll Experiment 3 HTTP server checks passed!');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
