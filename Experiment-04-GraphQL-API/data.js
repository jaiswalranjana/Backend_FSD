/**
 * Sample in-memory dataset for Experiment 4 GraphQL API.
 */

const initialCourses = [
  { id: 'c1', code: '25VA351', title: 'FSD Workshop-I', credits: 1 },
  { id: 'c2', code: '25CS301', title: 'Data Structures & Algorithms', credits: 4 },
  { id: 'c3', code: '25CS302', title: 'Database Management Systems', credits: 3 },
];

const initialStudents = [
  {
    id: 's1',
    name: 'Ranjana Jaiswal',
    email: 'ranjana@example.edu',
    age: 20,
    branch: 'CSE',
    courseIds: ['c1', 'c2'],
  },
  {
    id: 's2',
    name: 'Aarav Verma',
    email: 'aarav@example.edu',
    age: 21,
    branch: 'IT',
    courseIds: ['c1', 'c3'],
  },
  {
    id: 's3',
    name: 'Meera Nair',
    email: 'meera@example.edu',
    age: 19,
    branch: 'CSE',
    courseIds: ['c2', 'c3'],
  },
];

function createStore() {
  return {
    courses: initialCourses.map((c) => ({ ...c })),
    students: initialStudents.map((s) => ({ ...s, courseIds: [...s.courseIds] })),
    nextStudentNum: initialStudents.length + 1,
  };
}

module.exports = { createStore };
