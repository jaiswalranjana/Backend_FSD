# Experiment 09: Student REST API (Express + MongoDB + Mongoose)

## Aim

Build a modular RESTful API using Express.js, MongoDB, and Mongoose implementing:
- `POST /students` — Add a new student
- `GET /students` — Retrieve all students (with optional `?branch=` and `?minAge=` filters)
- `GET /students/:id` — Retrieve a single student by ID
- `PUT /students/:id` — Update a student by ID
- `DELETE /students/:id` — Delete a student by ID

## Technologies Used

- Node.js (v18+ recommended; verified on v24.13.1)
- Express `^4.21.2`
- Mongoose `^9.0.0`
- MongoDB Server (verified locally against MongoDB Server 9.0)
- `cors` & `dotenv`

## Folder Structure

```text
Experiment-09-Student-REST-API/
├── config/
│   └── db.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── server.js
├── test-api.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation Instructions

```bash
cd Experiments/Experiment-09-Student-REST-API
npm install
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
```

Ensure MongoDB is running locally or update `MONGODB_URI` in `.env`.

## Execution Commands

```bash
# Start server on http://localhost:5001
npm start

# Run automated end-to-end API tests
npm test
```

## Example API Requests

### 1. Create a student (`POST /students`)
```bash
curl -X POST http://localhost:5001/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Ananya Gupta","rollNumber":"25CS101","email":"ananya@example.edu","age":20,"branch":"CSE","semester":3}'
```

### 2. Retrieve all students (`GET /students`)
```bash
curl http://localhost:5001/students
curl "http://localhost:5001/students?branch=CSE&minAge=20"
```

### 3. Update a student (`PUT /students/:id`)
```bash
curl -X PUT http://localhost:5001/students/<STUDENT_ID> \
  -H "Content-Type: application/json" \
  -d '{"age":21,"semester":4}'
```

### 4. Delete a student (`DELETE /students/:id`)
```bash
curl -X DELETE http://localhost:5001/students/<STUDENT_ID>
```

## Expected Test Output

```text
[DB] Connected to MongoDB: 127.0.0.1/studentDB
PASS: GET /health -> 200 connected
PASS: POST /students (invalid payload) -> 400 Validation Error
PASS: POST /students -> 201 (id=...)
PASS: POST /students (duplicate email) -> 409 Conflict
PASS: GET /students?branch=CSE -> 200 includes created student
PASS: GET /students/not-an-object-id -> 400 Invalid ID
PASS: PUT /students/:id -> 200 (age=21, semester=4)
PASS: DELETE /students/:id -> 200
PASS: GET /students/:id after delete -> 404

All Experiment 9 Student REST API tests passed!
```

## Explanation of Implementation

- **`config/db.js`**: Connects Mongoose to `MONGODB_URI` with timeout protection.
- **`models/Student.js`**: Enforces schema validation (required fields, email format, uniqueness, age/semester bounds, timestamps) mapped to the `students` collection.
- **`middleware/errorHandler.js`**: Converts `ValidationError`, `CastError`, duplicate key (`11000`), and malformed JSON errors into clean HTTP status codes (`400`, `409`, `404`, `500`).
- **`routes/studentRoutes.js`**: Implements all CRUD routes with explicit update-field allowlisting and optional query filters.

## Important Concepts Learned

- Designing MVC-style Express + Mongoose REST APIs
- Schema-level validation and unique indexes
- Proper REST status codes (`200`, `201`, `400`, `404`, `409`, `500`)
- Centralized Express error middleware and graceful shutdown
