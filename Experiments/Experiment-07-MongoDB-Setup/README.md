# Experiment 07: MongoDB Setup (`studentDB.students`)

## Aim

Connect to a local MongoDB instance (or MongoDB Atlas via `MONGODB_URI`), create the database `studentDB`, create the collection `students` with schema validation and a unique index on `email`, and verify the setup.

## Technologies Used

- Node.js (v18+ recommended; verified on v24.13.1)
- MongoDB Server (verified locally against MongoDB Server 9.0)
- `mongodb` official Node.js driver
- `dotenv` for environment variable management

## Folder Structure

```text
Experiment-07-MongoDB-Setup/
├── .env.example
├── config.js
├── database-setup.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation Instructions

```bash
cd Experiments/Experiment-07-MongoDB-Setup
npm install
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
```

For **MongoDB Atlas**, update `MONGODB_URI` in `.env` with your Atlas connection string (never commit `.env` to Git).

## Execution Commands

```bash
npm start
# or: node database-setup.js
```

## Expected Output

```text
=== Experiment 7: MongoDB Database Setup ===

[CONNECT] Connected to MongoDB successfully. Ping: { ok: 1 }
[CREATE]  Created collection "studentDB.students" with JSON schema validator.
[INDEX]   Ensured unique index "email_1" on "students.email".
[CHECK]   Collections in "studentDB": students
[CHECK]   Databases on server: admin, config, local, studentDB
[CHECK]   Current document count in "studentDB.students": 0

MongoDB setup completed successfully!
[CLOSE]   MongoDB connection closed.
```

*(On subsequent runs, `[INFO] Collection "studentDB.students" already exists.` is displayed because the setup script is idempotent.)*

## Explanation of Implementation

- **`config.js`**: Loads `MONGODB_URI`, `DB_NAME`, and `COLLECTION_NAME` from `.env` with safe local defaults.
- **`database-setup.js`**: Connects using `MongoClient`, verifies connectivity with `{ ping: 1 }`, creates `studentDB.students` with a `$jsonSchema` validator (`name`, `age`, `branch`, `email`), creates a unique index on `email`, lists databases/collections, and closes the connection cleanly in `finally`.

## Important Concepts Learned

- Connecting Node.js to local MongoDB or MongoDB Atlas using `MongoClient`
- Keeping connection strings out of source code with `.env` and `.env.example`
- Idempotent collection creation with `$jsonSchema` validation
- Enforcing data uniqueness using MongoDB indexes
