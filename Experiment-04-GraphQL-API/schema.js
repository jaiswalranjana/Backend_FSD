/**
 * Experiment 4: GraphQL Schema Definition
 * Defines Student and Course types, input types, queries, and mutations.
 */

const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Course {
    id: ID!
    code: String!
    title: String!
    credits: Int!
  }

  type Student {
    id: ID!
    name: String!
    email: String!
    age: Int!
    branch: String!
    courses: [Course!]!
  }

  input StudentInput {
    name: String!
    email: String!
    age: Int!
    branch: String!
    courseIds: [ID!]
  }

  input UpdateStudentInput {
    name: String
    email: String
    age: Int
    branch: String
    courseIds: [ID!]
  }

  type Query {
    hello: String!
    students(branch: String): [Student!]!
    student(id: ID!): Student
    courses: [Course!]!
  }

  type Mutation {
    addStudent(input: StudentInput!): Student!
    updateStudent(id: ID!, input: UpdateStudentInput!): Student!
    deleteStudent(id: ID!): Boolean!
  }
`);

module.exports = { schema };
