# Experiment 08: MongoDB CRUD Operations

## Aim

Perform CRUD operations on the `studentDB.students` collection:
1. Insert **5 student records** (`insertMany`)
2. Find all students **older than 20** (`find` with `$gt`)
3. Update a student's age using **`$set`** (`updateOne`)
4. **Delete** one student (`deleteOne`)
5. Display all records before and after modifications

## Technologies Used

- Node.js (v18+ recommended; verified on v24.13.1)
- MongoDB Server (verified locally against MongoDB Server 9.0)
- `mongodb` official Node.js driver (`^8.0.0`)
- `dotenv`

## Folder Structure

```text
Experiment-08-MongoDB-CRUD/
├── .env.example
├── sample-students.js
├── operations.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation Instructions

```bash
cd Experiments/Experiment-08-MongoDB-CRUD
npm install
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
```

## Execution Commands

```bash
npm start
# or: node operations.js
```

## Equivalent `mongosh` Commands

```javascript
use studentDB

db.students.insertMany([ /* 5 student objects */ ])
db.students.find({ age: { $gt: 20 } })
db.students.updateOne({ email: "ranjana.exp08@example.edu" }, { $set: { age: 21 } })
db.students.deleteOne({ email: "meera.exp08@example.edu" })
```

## Expected Output

- Inserts 5 student records (ages: 19, 20, 21, 22, 23).
- `find({ age: { $gt: 20 } })` returns **3 students** (Kabir 21, Aarav 22, Ishita 23).
- `updateOne` with `$set` updates Ranjana's age from **20 → 21**.
- `deleteOne` removes Meera (1 deleted).
- Final table displays **4 remaining students**.

## Explanation of Implementation

- **`sample-students.js`**: Holds 5 clean student objects with unique `exp08` emails to avoid colliding with other experiments.
- **`operations.js`**: Removes previous `exp08` demo records before inserting so the script is safely idempotent across reruns, executes all four CRUD operations, prints formatted tables via `console.table()`, and closes the connection cleanly in `finally`.

## Important Concepts Learned

- Batch insertion with `insertMany()`
- Query comparison operators (`$gt`) and cursor sorting (`sort()`)
- Atomic field updates using `$set`
- Safe single-document deletion with `deleteOne()`
