/**
 * In-memory data store for Experiment 5 HTTP Routing.
 */

function createStudentsStore() {
  const items = [
    { id: 1, name: 'Ranjana Jaiswal', branch: 'CSE', age: 20 },
    { id: 2, name: 'Aarav Verma', branch: 'IT', age: 21 },
  ];
  let nextId = 3;

  return {
    getAll: () => items,
    getById: (id) => items.find((item) => item.id === id) || null,
    create: ({ name, branch, age }) => {
      const record = { id: nextId++, name: name.trim(), branch: branch.trim().toUpperCase(), age };
      items.push(record);
      return record;
    },
    update: (id, fields) => {
      const item = items.find((entry) => entry.id === id);
      if (!item) return null;
      if (fields.name !== undefined) item.name = fields.name.trim();
      if (fields.branch !== undefined) item.branch = fields.branch.trim().toUpperCase();
      if (fields.age !== undefined) item.age = fields.age;
      return item;
    },
    remove: (id) => {
      const index = items.findIndex((entry) => entry.id === id);
      if (index === -1) return null;
      const [removed] = items.splice(index, 1);
      return removed;
    },
  };
}

function validateStudentPayload(data, { partial = false } = {}) {
  if (!partial) {
    if (!data.name || typeof data.name !== 'string' || !data.name.trim()) {
      return 'Field "name" is required and must be a non-empty string.';
    }
    if (!data.branch || typeof data.branch !== 'string' || !data.branch.trim()) {
      return 'Field "branch" is required and must be a non-empty string.';
    }
    if (typeof data.age !== 'number' || !Number.isInteger(data.age) || data.age < 15 || data.age > 100) {
      return 'Field "age" is required and must be an integer between 15 and 100.';
    }
  } else {
    if (data.name !== undefined && (typeof data.name !== 'string' || !data.name.trim())) {
      return 'Field "name" must be a non-empty string.';
    }
    if (data.branch !== undefined && (typeof data.branch !== 'string' || !data.branch.trim())) {
      return 'Field "branch" must be a non-empty string.';
    }
    if (
      data.age !== undefined &&
      (typeof data.age !== 'number' || !Number.isInteger(data.age) || data.age < 15 || data.age > 100)
    ) {
      return 'Field "age" must be an integer between 15 and 100.';
    }
  }
  return null;
}

module.exports = { createStudentsStore, validateStudentPayload };
