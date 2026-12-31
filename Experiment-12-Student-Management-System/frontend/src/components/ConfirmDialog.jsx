export default function ConfirmDialog({ student, onConfirm, onCancel, deleting }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
      <div className="modal-card compact">
        <div className="modal-header">
          <h2 id="delete-title">Delete Student?</h2>
          <button
            type="button"
            className="close-btn"
            aria-label="Close dialog"
            onClick={onCancel}
          >
            &times;
          </button>
        </div>

        <div className="modal-body">
          <p>
            Are you sure you want to remove <strong>{student.name}</strong> (
            <code>{student.rollNumber}</code>)? This action cannot be undone.
          </p>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
