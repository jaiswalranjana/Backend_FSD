/**
 * Experiment 4: GraphQL Resolvers
 * Implements queries and mutations against the in-memory store.
 */

function hydrateStudent(student, courses) {
  return {
    ...student,
    courses: courses.filter((course) => student.courseIds.includes(course.id)),
  };
}

function createResolvers(store) {
  return {
    hello: () => 'Welcome to the FSD Workshop-I GraphQL API!',

    students: ({ branch }) => {
      const list = branch
        ? store.students.filter(
            (s) => s.branch.toLowerCase() === branch.trim().toLowerCase()
          )
        : store.students;
      return list.map((s) => hydrateStudent(s, store.courses));
    },

    student: ({ id }) => {
      const found = store.students.find((s) => s.id === id);
      return found ? hydrateStudent(found, store.courses) : null;
    },

    courses: () => store.courses,

    addStudent: ({ input }) => {
      if (!input.name.trim()) {
        throw new Error('Student name cannot be empty.');
      }
      if (!input.email.includes('@')) {
        throw new Error('A valid email address is required.');
      }
      if (input.age < 15 || input.age > 100) {
        throw new Error('Student age must be between 15 and 100.');
      }

      const duplicate = store.students.some(
        (s) => s.email.toLowerCase() === input.email.toLowerCase()
      );
      if (duplicate) {
        throw new Error(`Student with email "${input.email}" already exists.`);
      }

      const id = `s${store.nextStudentNum++}`;
      const newStudent = {
        id,
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        age: input.age,
        branch: input.branch.trim().toUpperCase(),
        courseIds: Array.isArray(input.courseIds) ? input.courseIds : ['c1'],
      };

      store.students.push(newStudent);
      return hydrateStudent(newStudent, store.courses);
    },

    updateStudent: ({ id, input }) => {
      const student = store.students.find((s) => s.id === id);
      if (!student) {
        throw new Error(`Student with id "${id}" not found.`);
      }

      if (input.name !== undefined) {
        if (!input.name.trim()) throw new Error('Student name cannot be empty.');
        student.name = input.name.trim();
      }
      if (input.email !== undefined) {
        if (!input.email.includes('@')) {
          throw new Error('A valid email address is required.');
        }
        student.email = input.email.trim().toLowerCase();
      }
      if (input.age !== undefined) {
        if (input.age < 15 || input.age > 100) {
          throw new Error('Student age must be between 15 and 100.');
        }
        student.age = input.age;
      }
      if (input.branch !== undefined) {
        student.branch = input.branch.trim().toUpperCase();
      }
      if (Array.isArray(input.courseIds)) {
        student.courseIds = input.courseIds;
      }

      return hydrateStudent(student, store.courses);
    },

    deleteStudent: ({ id }) => {
      const index = store.students.findIndex((s) => s.id === id);
      if (index === -1) {
        return false;
      }
      store.students.splice(index, 1);
      return true;
    },
  };
}

module.exports = { createResolvers };
