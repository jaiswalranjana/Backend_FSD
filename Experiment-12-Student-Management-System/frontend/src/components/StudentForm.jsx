import { useEffect, useState } from 'react';
import { BRANCH_OPTIONS } from '../services/studentApi';

const EMPTY_FORM = {
  name: '',
  rollNumber: '',
  email: '',
  age: '',
  branch: 'CSE',
  semester: '3',
  phone: '',
};

export default function StudentForm({ initialStudent, onSubmit, onClose, submitting }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const isEditing = Boolean(initialStudent);

  useEffect(() => {
    if (initialStudent) {
      setForm({
        name: initialStudent.name || '',
        rollNumber: initialStudent.rollNumber || '',
        email: initialStudent.email || '',
        age: String(initialStudent.age ?? ''),
        branch: initialStudent.branch || 'CSE',
        semester: String(initialStudent.semester ?? '3'),
        phone: initialStudent.phone || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [initialStudent]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const ageNum = Number(form.age);
    const semNum = Number(form.semester);

    if (form.name.trim().length < 2) {
      setError('Student name must be at least 2 characters.');
      return;
    }
    if (!form.rollNumber.trim()) {
      setError('Roll number is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!Number.isInteger(ageNum) || ageNum < 15 || ageNum > 100) {
      setError('Age must be a whole number between 15 and 100.');
      return;
    }
    if (!Number.isInteger(semNum) || semNum < 1 || semNum > 8) {
      setError('Semester must be between 1 and 8.');
      return;
    }

    try {
      await onSubmit({
        name: form.name.trim(),
        rollNumber: form.rollNumber.trim().toUpperCase(),
        email: form.email.trim().toLowerCase(),
        age: ageNum,
        branch: form.branch,
        semester: semNum,
        phone: form.phone.trim(),
      });
    } catch (err) {
      setError(err.message || 'Failed to save student record.');
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="form-title">{isEditing ? 'Edit Student' : 'Add New Student'}</h2>
          <button
            type="button"
            className="close-btn"
            aria-label="Close modal"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="form-error">{error}</div>}

            <div className="form-grid">
              <div className="form-field full">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  className="control-input"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Ananya Gupta"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="rollNumber">Roll Number *</label>
                <input
                  id="rollNumber"
                  name="rollNumber"
                  className="control-input"
                  value={form.rollNumber}
                  onChange={handleChange}
                  placeholder="e.g. 25CS106"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="branch">Branch *</label>
                <select
                  id="branch"
                  name="branch"
                  className="control-select"
                  value={form.branch}
                  onChange={handleChange}
                >
                  {BRANCH_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field full">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="control-input"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. ananya@campus.edu"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="age">Age *</label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  min="15"
                  max="100"
                  className="control-input"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="e.g. 20"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="semester">Semester *</label>
                <select
                  id="semester"
                  name="semester"
                  className="control-select"
                  value={form.semester}
                  onChange={handleChange}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={String(sem)}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field full">
                <label htmlFor="phone">Phone (Optional)</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="control-input"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g. 9876543210"
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
