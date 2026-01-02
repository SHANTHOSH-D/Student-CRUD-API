export default function DashboardSummary({ totalStudents, loading }) {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <div className="card-box">
        <div style={{ fontSize: 12, color: 'var(--muted)' }}>Students</div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{loading ? '...' : totalStudents}</div>
      </div>
      <div className="card-box">
        <div style={{ fontSize: 12, color: 'var(--muted)' }}>Courses</div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>—</div>
      </div>
    </div>
  )
}
