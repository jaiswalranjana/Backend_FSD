/**
 * Automated verification script for Experiment 4 GraphQL API.
 * Tests hello query, students query, branch filter, addStudent, updateStudent, deleteStudent, and error handling.
 */

const assert = require('assert');
const { createApp } = require('./server');

async function gql(url, query, variables = {}) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  return response.json();
}

async function runTests() {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const url = `http://127.0.0.1:${port}/graphql`;

  try {
    // 1. Hello & initial students
    const q1 = await gql(url, `{ hello students { id name branch courses { code } } }`);
    assert.strictEqual(q1.errors, undefined);
    assert.strictEqual(q1.data.students.length, 3);
    console.log('PASS: Query hello & students (3 sample records with nested courses)');

    // 2. Branch filter
    const q2 = await gql(url, `{ students(branch: "CSE") { name } }`);
    assert.strictEqual(q2.data.students.length, 2);
    console.log('PASS: Query students(branch: "CSE") -> 2 results');

    // 3. Add student mutation
    const m1 = await gql(
      url,
      `mutation Add($input: StudentInput!) {
        addStudent(input: $input) { id name age branch }
      }`,
      {
        input: {
          name: 'Kabir Sen',
          email: 'kabir@example.edu',
          age: 22,
          branch: 'ECE',
          courseIds: ['c1'],
        },
      }
    );
    assert.strictEqual(m1.errors, undefined);
    const createdId = m1.data.addStudent.id;
    assert.strictEqual(m1.data.addStudent.name, 'Kabir Sen');
    console.log(`PASS: Mutation addStudent -> created ${createdId}`);

    // 4. Update student mutation
    const m2 = await gql(
      url,
      `mutation Update($id: ID!, $input: UpdateStudentInput!) {
        updateStudent(id: $id, input: $input) { id age branch }
      }`,
      { id: createdId, input: { age: 23, branch: 'CSE' } }
    );
    assert.strictEqual(m2.errors, undefined);
    assert.strictEqual(m2.data.updateStudent.age, 23);
    assert.strictEqual(m2.data.updateStudent.branch, 'CSE');
    console.log(`PASS: Mutation updateStudent -> age updated to 23`);

    // 5. Validation error check (duplicate email)
    const bad = await gql(
      url,
      `mutation Add($input: StudentInput!) { addStudent(input: $input) { id } }`,
      { input: { name: 'Dup', email: 'kabir@example.edu', age: 20, branch: 'CSE' } }
    );
    assert.ok(bad.errors && bad.errors.length > 0);
    console.log('PASS: Duplicate email rejected with GraphQL error');

    // 6. Delete student mutation
    const m3 = await gql(url, `mutation Del($id: ID!) { deleteStudent(id: $id) }`, {
      id: createdId,
    });
    assert.strictEqual(m3.data.deleteStudent, true);
    console.log(`PASS: Mutation deleteStudent -> deleted ${createdId}`);

    console.log('\nAll Experiment 4 GraphQL API checks passed!');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
