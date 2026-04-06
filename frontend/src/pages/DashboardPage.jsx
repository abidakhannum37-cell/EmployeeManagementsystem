import { useEffect, useState } from 'react'
import { fetchEmployees } from '../services/api'
import Loading from '../components/Loading'

export default function DashboardPage() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const response = await fetchEmployees()
        setEmployees(response.data)
      } catch (err) {
        setError('Unable to load employee data.')
      } finally {
        setLoading(false)
      }
    }
    loadEmployees()
  }, [])

  const grouped = employees.reduce((acc, employee) => {
    const department = employee.department || 'Other'
    acc[department] = (acc[department] || 0) + 1
    return acc
  }, {})

  if (loading) {
    return <Loading />
  }

  return (
    <div className="card">
      <div className="section-title">Dashboard</div>
      {error && <div className="message error">{error}</div>}
      <div className="stats-grid">
        <div className="stat-card">
          <strong>Total employees</strong>
          <div>{employees.length}</div>
        </div>
        {Object.entries(grouped).map(([department, count]) => (
          <div className="stat-card" key={department}>
            <strong>{department}</strong>
            <div>{count} employee{count === 1 ? '' : 's'}</div>
          </div>
        ))}
      </div>
      {employees.length === 0 && <div className="empty-state">No employees available yet.</div>}
    </div>
  )
}
