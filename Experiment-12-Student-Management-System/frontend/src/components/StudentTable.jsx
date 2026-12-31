export default function StudentTable({ students, loading, onEdit, onDelete }) {
  if (loading && students.length === 0) {
    return (
      <div className="panel state-box">
        <h3>Loading students...</h3>
        <p>Fetching records from the REST API.</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="panel state-box">
        <h3>No students found</h3>
        <p>Try clearing your filters or click &ldquo;+ Add Student&rdquo; to create a record.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="table-scroll">
        <table className="student-table">
          <thead>
            <tr>
              <th>Roll No.</th>
              <th>Student</th>
              <th>Branch</th>
              <th>Age</th>
              <th>Semester</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>
                  <span className="roll-chip">{student.rollNumber}</span>
                </td>
                <td>
                  <div className="student-name">{student.name}</div>
                  <div className="student-email">{student.email}</div>
                </td>
                <td>
                  <span className="branch-badge">{student.branch}</span>
                </td>
                <td>{student.age}</td>
                <td>Sem {student.semester}</td>
                <td>{student.phone || '—'}</td>
                <td>
                  <div className="action-group">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost-danger btn-sm"
                      onClick={() => onDelete(student)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
