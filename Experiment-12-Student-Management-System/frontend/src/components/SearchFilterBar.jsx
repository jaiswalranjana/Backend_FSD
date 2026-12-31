import { BRANCH_OPTIONS } from '../services/studentApi';

export default function SearchFilterBar({
  search,
  onSearchChange,
  branch,
  onBranchChange,
  sort,
  onSortChange,
  onRefresh,
  loading,
}) {
  return (
    <section className="toolbar" aria-label="Search and filter students">
      <label className="sr-only" htmlFor="student-search">
        Search students
      </label>
      <input
        id="student-search"
        type="search"
        className="control-input search-input"
        placeholder="Search by name, roll number, or email..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <label className="sr-only" htmlFor="branch-filter">
        Filter by branch
      </label>
      <select
        id="branch-filter"
        className="control-select"
        value={branch}
        onChange={(e) => onBranchChange(e.target.value)}
      >
        <option value="ALL">All Branches</option>
        {BRANCH_OPTIONS.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </select>

      <label className="sr-only" htmlFor="sort-order">
        Sort students
      </label>
      <select
        id="sort-order"
        className="control-select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="name_asc">Name (A–Z)</option>
        <option value="name_desc">Name (Z–A)</option>
        <option value="age_asc">Age (Low–High)</option>
        <option value="age_desc">Age (High–Low)</option>
      </select>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={onRefresh}
        disabled={loading}
      >
        {loading ? 'Refreshing...' : 'Refresh'}
      </button>
    </section>
  );
}
