const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed (${response.status})`);
  }
  return payload;
}

export const BRANCH_OPTIONS = ['CSE', 'IT', 'ECE', 'EE', 'ME', 'CE', 'AIML', 'DS'];

export async function checkHealth() {
  return request('/health');
}

export async function fetchStudents({ search = '', branch = 'ALL', sort = 'newest' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (branch && branch !== 'ALL') params.set('branch', branch);
  if (sort) params.set('sort', sort);
  const query = params.toString();
  return request(`/students${query ? `?${query}` : ''}`);
}

export async function fetchStats() {
  return request('/students/stats');
}

export async function createStudent(student) {
  return request('/students', {
    method: 'POST',
    body: JSON.stringify(student),
  });
}

export async function updateStudent(id, student) {
  return request(`/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(student),
  });
}

export async function deleteStudent(id) {
  return request(`/students/${id}`, {
    method: 'DELETE',
  });
}
