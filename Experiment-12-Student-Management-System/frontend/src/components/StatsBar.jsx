export default function StatsBar({ stats }) {
  const cards = [
    { label: 'Total Students', value: stats.total ?? 0 },
    { label: 'Average Age', value: stats.averageAge ? `${stats.averageAge}` : '—' },
    { label: 'Active Branches', value: stats.branchCount ?? 0 },
    { label: 'Highest Semester', value: stats.maxSemester ? `Sem ${stats.maxSemester}` : '—' },
  ];

  return (
    <section className="stats-grid" aria-label="Student summary statistics">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <div className="stat-label">{card.label}</div>
          <div className="stat-value">{card.value}</div>
        </div>
      ))}
    </section>
  );
}
