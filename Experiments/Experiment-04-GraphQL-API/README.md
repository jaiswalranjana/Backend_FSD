# Experiment 04: GraphQL API

## Aim

Build a basic GraphQL API using Express and a modern compatible GraphQL integration (`graphql-http` + `graphql`) featuring:
- A strongly typed GraphQL schema (`Student`, `Course`, input types)
- Queries (`hello`, `students`, `student`, `courses`)
- Mutations (`addStudent`, `updateStudent`, `deleteStudent`)
- Sample dataset and input validation
- Automated API testing and a built-in browser query explorer

> **Note on package choice:** The legacy `express-graphql` package is deprecated and has peer dependency conflicts with GraphQL 16+. This project uses **`graphql-http`**, the official GraphQL Foundation replacement for Express.

## Technologies Used

- Node.js (v18+ recommended; verified on v24.13.1)
- Express `^4.21.2`
- `graphql` `^16.10.0`
- `graphql-http` `^1.22.4`

## Folder Structure

```text
Experiment-04-GraphQL-API/
├── data.js
├── schema.js
├── resolvers.js
├── server.js
├── test-api.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation Instructions

```bash
cd Experiments/Experiment-04-GraphQL-API
npm install
```

## Execution Commands

```bash
# Start server on http://localhost:4000
npm start

# Run automated GraphQL query & mutation tests
npm test
```

Open `http://localhost:4000/` in your browser to use the built-in query explorer, or send `POST` requests to `http://localhost:4000/graphql`.

## Sample Queries & Mutations

### Query all students with courses
```graphql
query {
  hello
  students {
    id
    name
    age
    branch
    courses {
      code
      title
    }
  }
}
```

### Add a student (Mutation)
```graphql
mutation {
  addStudent(input: {
    name: "Kabir Sen"
    email: "kabir@example.edu"
    age: 22
    branch: "ECE"
    courseIds: ["c1"]
  }) {
    id
    name
    age
    branch
  }
}
```

### Update a student (Mutation)
```graphql
mutation {
  updateStudent(id: "s1", input: { age: 21 }) {
    id
    name
    age
  }
}
```

### Delete a student (Mutation)
```graphql
mutation {
  deleteStudent(id: "s3")
}
```

## Expected Output

```text
PASS: Query hello & students (3 sample records with nested courses)
PASS: Query students(branch: "CSE") -> 2 results
PASS: Mutation addStudent -> created s4
PASS: Mutation updateStudent -> age updated to 23
PASS: Duplicate email rejected with GraphQL error
PASS: Mutation deleteStudent -> deleted s4

All Experiment 4 GraphQL API checks passed!
```

## Explanation of Implementation

- **`schema.js`**: Defines GraphQL types, inputs, queries, and mutations using `buildSchema`.
- **`data.js`**: Supplies isolated sample students and courses via `createStore()`.
- **`resolvers.js`**: Implements query/mutation resolvers with validation (empty name, invalid email, age range, duplicate email) and nested course hydration.
- **`server.js`**: Mounts `graphql-http` at `/graphql`, a health endpoint at `/health`, and a zero-CDN interactive playground at `/`.

## Important Concepts Learned

- Schema Definition Language (SDL), object types, input types, queries, and mutations
- Resolving nested relationships (`Student.courses`)
- Handling validation errors inside GraphQL resolvers
- Using the official `graphql-http` adapter with Express
