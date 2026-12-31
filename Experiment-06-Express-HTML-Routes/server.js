/**
 * Experiment 6: Express.js server serving separate HTML files using the fs module.
 * Routes:
 *   GET /          -> public/index.html
 *   GET /about     -> public/about.html
 *   GET /contact   -> public/contact.html
 *   GET /style.css -> public/style.css
 *   Fallback       -> public/404.html (404 status)
 */

const express = require('express');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3003;
const PUBLIC_DIR = path.join(__dirname, 'public');

function serveFileWithFs(res, fileName, contentType, statusCode = 200) {
  const filePath = path.join(PUBLIC_DIR, fileName);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`[FS ERROR] Could not read ${fileName}:`, err.message);
      res.status(500).type('text/plain').send('Internal Server Error: Unable to load page.');
      return;
    }

    res.status(statusCode).type(contentType).send(data);
  });
}

function createApp() {
  const app = express();

  app.get('/style.css', (_req, res) => {
    serveFileWithFs(res, 'style.css', 'text/css; charset=utf-8');
  });

  app.get('/', (_req, res) => {
    serveFileWithFs(res, 'index.html', 'text/html; charset=utf-8');
  });

  app.get('/about', (_req, res) => {
    serveFileWithFs(res, 'about.html', 'text/html; charset=utf-8');
  });

  app.get('/contact', (_req, res) => {
    serveFileWithFs(res, 'contact.html', 'text/html; charset=utf-8');
  });

  app.use((_req, res) => {
    serveFileWithFs(res, '404.html', 'text/html; charset=utf-8', 404);
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Express HTML server running at http://localhost:${PORT}`);
    console.log('Routes: /, /about, /contact');
  });
}

module.exports = { createApp };
