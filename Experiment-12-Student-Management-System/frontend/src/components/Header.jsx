export default function Header({ apiStatus, onAddClick }) {
  return (
    <header className="app-header">
      <div className="container header-inner">
        <div className="brand-group">
          <div className="brand-logo" aria-hidden="true">
            SMS
          </div>
          <div>
            <h1>Student Management System</h1>
            <p className="brand-subtitle">
              FSD Workshop-I &middot; React + Express + MongoDB
            </p>
          </div>
        </div>

        <div className="header-actions">
          <span
            className={`status-pill ${apiStatus}`}
            title="Live backend & database status"
          >
            <span className="status-dot" />
            {apiStatus === 'online'
              ? 'API Connected'
              : apiStatus === 'offline'
              ? 'API Offline'
              : 'Checking API...'}
          </span>

          <button type="button" className="btn btn-primary" onClick={onAddClick}>
            + Add Student
          </button>
        </div>
      </div>
    </header>
  );
}
