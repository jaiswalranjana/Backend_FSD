# Experiment 05: HTTP Routing in Node.js

## Aim

Implement manual HTTP routing using Node.js built-in `http` module to handle `GET`, `POST`, `PUT`, and `DELETE` requests with JSON parsing, validation, and structured error handling.

## Technologies Used

- Node.js (v18+ recommended; verified on v24.13.1)
- Built-in `http`, `assert`, and `fetch` APIs

## Folder Structure

```text
Experiment-05-HTTP-Routing/
├── data/
│   └── studentsStore.js
├── utils/
│   └── httpHelpers.js
├── server.js
├── test-routes.js
├── package.json
└── README.md
```

## Installation Instructions

No external dependencies are required.

```bash
cd Experiments/Experiment-05-HTTP-Routing
```

## Execution Commands

```bash
# Start server on http://localhost:3002
npm start

# Run automated routing tests
npm test
```

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/` | Lists available API endpoints |
| `GET` | `/students` | Retrieve all students |
| `GET` | `/students/:id` | Retrieve a single student by numeric ID |
| `POST` | `/students` | Create a new student (`name`, `branch`, `age`) |
| `PUT` | `/students/:id` | Update fields of an existing student |
| `DELETE` | `/students/:id` | Remove a student by ID |

### Example `curl` Commands

```bash
curl http://localhost:3002/students
curl -X POST http://localhost:3002/students -H "Content-Type: application/json" -d '{"name":"Neha Rao","branch":"CSE","age":22}'
curl -X PUT http://localhost:3002/students/3 -H "Content-Type: application/json" -d '{"age":23}'
curl -X DELETE http://localhost:3002/students/3
```

## Expected Output

```text
PASS: GET /students -> 200 (2 records)
PASS: POST /students -> 201 (created id=3)
PASS: POST /students (malformed JSON) -> 400
PASS: GET /students/3 -> 200
PASS: PUT /students/3 -> 200 (age updated to 23)
PASS: DELETE /students/3 -> 200
PASS: GET /students/3 after delete -> 404
PASS: DELETE /students -> 405 Method Not Allowed

All Experiment 5 HTTP routing checks passed!
```

## Explanation of Implementation

- **`utils/httpHelpers.js`**: Provides `sendJson()` and stream-based `parseJsonBody()` with a 1 MB payload size guard and invalid JSON rejection (`400`).
- **`data/studentsStore.js`**: Encapsulates the in-memory student array and validates both full (`POST`) and partial (`PUT`) payloads.
- **`server.js`**: Matches routes manually via pathname checks and regex (`/^\/students\/(\d+)$/`), returning proper status codes (`200`, `201`, `400`, `404`, `405`, `413`, `500`).

## Important Concepts Learned

- Manual URL & HTTP method routing without Express
- Reading streamed request bodies with `req.on('data')` and `req.on('end')`
- Proper JSON serialization, `Content-Length`, and `Allow` headers
- Defending against malformed JSON and oversized payloads
