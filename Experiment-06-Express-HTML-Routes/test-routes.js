/**
 * Automated verification script for Experiment 6 Express HTML Routes.
 */

const assert = require('assert');
const { createApp } = require('./server');

async function runTests() {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const home = await fetch(`${base}/`);
    assert.strictEqual(home.status, 200);
    assert.ok(home.headers.get('content-type').includes('text/html'));
    assert.ok((await home.text()).includes('Welcome to Express HTML Routing'));
    console.log('PASS: GET / -> 200 index.html');

    const about = await fetch(`${base}/about`);
    assert.strictEqual(about.status, 200);
    assert.ok((await about.text()).includes('About This Experiment'));
    console.log('PASS: GET /about -> 200 about.html');

    const contact = await fetch(`${base}/contact`);
    assert.strictEqual(contact.status, 200);
    assert.ok((await contact.text()).includes('Contact Information'));
    console.log('PASS: GET /contact -> 200 contact.html');

    const css = await fetch(`${base}/style.css`);
    assert.strictEqual(css.status, 200);
    assert.ok(css.headers.get('content-type').includes('text/css'));
    console.log('PASS: GET /style.css -> 200 text/css');

    const missing = await fetch(`${base}/does-not-exist`);
    assert.strictEqual(missing.status, 404);
    assert.ok((await missing.text()).includes('Page Not Found'));
    console.log('PASS: GET /does-not-exist -> 404 custom 404.html');

    console.log('\nAll Experiment 6 Express HTML route checks passed!');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
