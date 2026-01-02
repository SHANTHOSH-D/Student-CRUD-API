import { useEffect, useState } from 'react'
import { getStudents } from '../services/api'
import DashboardSummary from '../components/dashboard'

export default function Dashboard() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getStudents()
      .then((res) => setStudents(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h1>Dashboard</h1>
      <DashboardSummary totalStudents={students.length} loading={loading} />

      <section style={{ marginTop: 16 }}>
        <h2>Recent students</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {students.slice(0, 5).map((s) => (
              <li key={s.id}>{s.name} — {s.course}</li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}