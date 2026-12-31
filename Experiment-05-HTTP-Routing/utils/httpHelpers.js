/**
 * Helper utilities for sending JSON responses and parsing request bodies
 * without external frameworks.
 */

const MAX_BODY_SIZE = 1e6; // 1 MB safety limit

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';

    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > MAX_BODY_SIZE) {
        req.destroy();
        reject({ statusCode: 413, message: 'Request body exceeds 1 MB limit.' });
      }
    });

    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (_err) {
        reject({ statusCode: 400, message: 'Invalid JSON payload.' });
      }
    });

    req.on('error', () => {
      reject({ statusCode: 400, message: 'Error reading request stream.' });
    });
  });
}

module.exports = { sendJson, parseJsonBody };
