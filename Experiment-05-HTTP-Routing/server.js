/**
 * Experiment 5: HTTP Routing in pure Node.js
 * Implements GET, POST, PUT, and DELETE routes for /students with JSON responses
 * and centralized error handling.
 */

const http = require('http');
const { sendJson, parseJsonBody } = require('./utils/httpHelpers');
const { createStudentsStore, validateStudentPayload } = require('./data/studentsStore');

const PORT = Number(process.env.PORT) || 3002;

function createServer() {
  const store = createStudentsStore();

  return http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;
    const method = req.method.toUpperCase();

    try {
      // Root endpoint summarizing supported routes
      if (pathname === '/' && method === 'GET') {
        return sendJson(res, 200, {
          message: 'Experiment 05: Node.js HTTP Routing API',
          endpoints: [
            'GET    /students',
            'GET    /students/:id',
            'POST   /students',
            'PUT    /students/:id',
            'DELETE /students/:id',
          ],
        });
      }

      // Collection routes: /students
      if (pathname === '/students') {
        if (method === 'GET') {
          return sendJson(res, 200, {
            count: store.getAll().length,
            data: store.getAll(),
          });
        }

        if (method === 'POST') {
          const body = await parseJsonBody(req);
          const error = validateStudentPayload(body);
          if (error) {
            return sendJson(res, 400, { error: 'Validation Error', message: error });
          }
          const created = store.create(body);
          return sendJson(res, 201, {
            message: 'Student created successfully.',
            data: created,
          });
        }

        res.setHeader('Allow', 'GET, POST');
        return sendJson(res, 405, {
          error: 'Method Not Allowed',
          message: `Method ${method} is not allowed on /students.`,
        });
      }

      // Item routes: /students/:id
      const itemMatch = pathname.match(/^\/students\/(\d+)$/);
      if (itemMatch) {
        const id = Number(itemMatch[1]);

        if (method === 'GET') {
          const student = store.getById(id);
          if (!student) {
            return sendJson(res, 404, { error: 'Not Found', message: `Student ${id} not found.` });
          }
          return sendJson(res, 200, { data: student });
        }

        if (method === 'PUT') {
          const body = await parseJsonBody(req);
          const error = validateStudentPayload(body, { partial: true });
          if (error) {
            return sendJson(res, 400, { error: 'Validation Error', message: error });
          }
          const updated = store.update(id, body);
          if (!updated) {
            return sendJson(res, 404, { error: 'Not Found', message: `Student ${id} not found.` });
          }
          return sendJson(res, 200, {
            message: 'Student updated successfully.',
            data: updated,
          });
        }

        if (method === 'DELETE') {
          const removed = store.remove(id);
          if (!removed) {
            return sendJson(res, 404, { error: 'Not Found', message: `Student ${id} not found.` });
          }
          return sendJson(res, 200, {
            message: 'Student deleted successfully.',
            data: removed,
          });
        }

        res.setHeader('Allow', 'GET, PUT, DELETE');
        return sendJson(res, 405, {
          error: 'Method Not Allowed',
          message: `Method ${method} is not allowed on ${pathname}.`,
        });
      }

      // Fallback 404
      return sendJson(res, 404, {
        error: 'Not Found',
        message: `Route ${method} ${pathname} not found.`,
      });
    } catch (err) {
      const status = err.statusCode || 500;
      return sendJson(res, status, {
        error: status === 500 ? 'Internal Server Error' : 'Request Error',
        message: err.message || 'An unexpected error occurred.',
      });
    }
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`HTTP Routing server listening at http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
