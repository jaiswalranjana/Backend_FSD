/**
 * Experiment 3: Basic HTTP Server using Node.js http module
 * - Displays "Hello World" on "/"
 * - Sets explicit HTTP status codes (200, 204, 404, 405)
 * - Returns informative response headers
 * - Inspects incoming request headers on "/headers"
 */

const http = require('http');

const PORT = Number(process.env.PORT) || 3001;

function createServer() {
  return http.createServer((req, res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = parsedUrl.pathname;
    const method = req.method.toUpperCase();

    console.log(`[${new Date().toISOString()}] ${method} ${pathname}`);

    // Common headers returned on every response
    res.setHeader('X-Powered-By', 'Node.js HTTP Module');
    res.setHeader('X-Course-Code', '25VA351');
    res.setHeader('Cache-Control', 'no-store');

    // Ignore browser favicon noise cleanly
    if (pathname === '/favicon.ico') {
      res.writeHead(204);
      res.end();
      return;
    }

    // Only allow GET and HEAD for this basic server
    if (method !== 'GET' && method !== 'HEAD') {
      res.writeHead(405, {
        'Content-Type': 'application/json; charset=utf-8',
        Allow: 'GET, HEAD',
      });
      res.end(
        JSON.stringify({
          status: 405,
          error: 'Method Not Allowed',
          message: `Method ${method} is not supported on this server.`,
        })
      );
      return;
    }

    if (pathname === '/') {
      const body = 'Hello World\n';
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
      });
      res.end(method === 'HEAD' ? undefined : body);
      return;
    }

    if (pathname === '/headers') {
      const payload = JSON.stringify(
        {
          message: 'Incoming request headers and key response headers',
          requestHeaders: req.headers,
          responseHeaders: res.getHeaders(),
        },
        null,
        2
      );
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload),
      });
      res.end(method === 'HEAD' ? undefined : payload);
      return;
    }

    if (pathname === '/info') {
      const payload = JSON.stringify(
        {
          service: 'Experiment 03 HTTP Server',
          httpVersion: req.httpVersion,
          method,
          path: pathname,
          nodeVersion: process.version,
          timestamp: new Date().toISOString(),
        },
        null,
        2
      );
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload),
      });
      res.end(method === 'HEAD' ? undefined : payload);
      return;
    }

    // 404 Not Found for all other paths
    const notFound = JSON.stringify(
      {
        status: 404,
        error: 'Not Found',
        message: `Route "${pathname}" does not exist. Try "/", "/headers", or "/info".`,
      },
      null,
      2
    );
    res.writeHead(404, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(notFound),
    });
    res.end(method === 'HEAD' ? undefined : notFound);
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`HTTP server running at http://localhost:${PORT}/`);
    console.log('Available routes: GET /, GET /headers, GET /info');
  });

  process.on('SIGINT', () => {
    console.log('\nShutting down HTTP server...');
    server.close(() => process.exit(0));
  });
}

module.exports = { createServer };
