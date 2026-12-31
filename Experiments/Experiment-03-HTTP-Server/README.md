# Experiment 03: Basic HTTP Server

## Aim

Create a basic HTTP server using Node.js `http.createServer()` that:
- Responds with `"Hello World"`
- Returns appropriate HTTP status codes (`200`, `204`, `404`, `405`)
- Sets and displays HTTP headers
- Handles basic `GET` / `HEAD` requests

## Technologies Used

- Node.js (v18+ recommended; verified on v24.13.1)
- Built-in `http` and `assert` modules

## Folder Structure

```text
Experiment-03-HTTP-Server/
├── server.js
├── test-server.js
├── package.json
└── README.md
```

## Installation Instructions

No external dependencies are required.

```bash
cd Experiments/Experiment-03-HTTP-Server
```

## Execution Commands

```bash
# Start the server (default port 3001)
npm start
# or: node server.js

# Run automated verification tests
npm test
```

## Expected Output

When visiting `http://localhost:3001/`:
- Status: `200 OK`
- Headers include:
  - `Content-Type: text/plain; charset=utf-8`
  - `X-Powered-By: Node.js HTTP Module`
  - `X-Course-Code: 25VA351`
  - `Cache-Control: no-store`
- Body: `Hello World`

Additional routes:
- `GET /headers` — Returns incoming request headers and configured response headers as JSON.
- `GET /info` — Returns server metadata as JSON.
- Unknown routes return `404 Not Found`.
- Unsupported HTTP methods (e.g., `POST /`) return `405 Method Not Allowed` with `Allow: GET, HEAD`.

Test output:
```text
PASS: GET / -> 200 "Hello World" with custom headers
PASS: GET /headers -> 200 JSON headers payload
PASS: GET /info -> 200 JSON server info
PASS: GET /unknown -> 404 Not Found
PASS: POST / -> 405 Method Not Allowed

All Experiment 3 HTTP server checks passed!
```

## Explanation of Implementation

`server.js` exports a `createServer()` factory so it can be run directly (`require.main === module`) or bound to an ephemeral port inside `test-server.js`. Every request is parsed using the standard `URL` class, tagged with common response headers, checked against allowed HTTP methods, and routed to the appropriate handler.

## Important Concepts Learned

- Creating HTTP servers without frameworks using `http.createServer()`
- Setting response headers with `res.setHeader()` and `res.writeHead()`
- Returning semantically accurate HTTP status codes (`200`, `204`, `404`, `405`)
- Writing automated HTTP integration tests with Node's built-in `http` and `assert` modules
