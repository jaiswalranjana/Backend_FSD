import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import SearchFilterBar from './components/SearchFilterBar';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import {
  checkHealth,
  createStudent,
  deleteStudent,
  fetchStats,
  fetchStudents,
  updateStudent,
} from './services/studentApi';
import './App.css';

export default function App() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ total: 0, averageAge: 0, branchCount: 0, maxSemester: 0 });
  const [apiStatus, setApiStatus] = useState('checking');
  const [search, setSearch] = useState('');
  const [branch, setBranch] = useState('ALL');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [toast, setToast] = useState(null);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [listRes, statsRes] = await Promise.all([
        fetchStudents({ search, branch, sort }),
        fetchStats(),
      ]);
      setStudents(listRes.data || []);
      setStats(statsRes.data || {});
      setApiStatus('online');
    } catch (err) {
      setError(err.message || 'Unable to connect to the backend API.');
      setApiStatus('offline');
    } finally {
      setLoading(false);
    }
  }, [search, branch, sort]);

  useEffect(() => {
    checkHealth()
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('offline'));
  }, []);

  useEffect(() => {
    const timer = setTimeout(loadData, 200);
    return () => clearTimeout(timer);
  }, [loadData]);

  function openAddModal() {
    setEditingStudent(null);
    setFormOpen(true);
  }

  function openEditModal(student) {
    setEditingStudent(student);
    setFormOpen(true);
  }

  async function handleFormSubmit(payload) {
    setSubmitting(true);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, payload);
        showToast('success', `Updated ${payload.name} successfully.`);
      } else {
        await createStudent(payload);
        showToast('success', `Added ${payload.name} successfully.`);
      }
      setFormOpen(false);
      setEditingStudent(null);
      await loadData();
    } finally {
      setSubmitting(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteStudent(deleteTarget._id);
      showToast('success', `Deleted ${deleteTarget.name}.`);
      setDeleteTarget(null);
      await loadData();
    } catch (err) {
      showToast('error', err.message || 'Failed to delete student.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="app-shell">
      <Header apiStatus={apiStatus} onAddClick={openAddModal} />

      <main className="container main-content">
        <StatsBar stats={stats} />

        <SearchFilterBar
          search={search}
          onSearchChange={setSearch}
          branch={branch}
          onBranchChange={setBranch}
          sort={sort}
          onSortChange={setSort}
          onRefresh={loadData}
          loading={loading}
        />

        {error && (
          <div className="alert-banner" role="alert">
            <strong>Connection error:</strong> {error} Make sure the SMS backend server is running
            and <code>VITE_API_BASE_URL</code> is configured correctly.
          </div>
        )}

        <StudentTable
          students={students}
          loading={loading}
          onEdit={openEditModal}
          onDelete={setDeleteTarget}
        />
      </main>

      <footer className="app-footer">
        B.Tech Semester III &middot; FSD Workshop-I (25VA351) &middot; Experiment 12: Student
        Management System
      </footer>

      {formOpen && (
        <StudentForm
          initialStudent={editingStudent}
          onSubmit={handleFormSubmit}
          onClose={() => {
            setFormOpen(false);
            setEditingStudent(null);
          }}
          submitting={submitting}
        />
      )}

      <ConfirmDialog
        student={deleteTarget}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
        deleting={deleting}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
