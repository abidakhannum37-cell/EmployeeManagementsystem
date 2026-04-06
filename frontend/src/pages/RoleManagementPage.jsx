import { useEffect, useState } from 'react'
import { fetchRoles, createRole, deleteRole } from '../services/api'
import Loading from '../components/Loading'

export default function RoleManagementPage() {
  const [roles, setRoles] = useState([])
  const [loading, setLoading] = useState(true)
  const [newRole, setNewRole] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const loadRoles = async () => {
    setLoading(true)
    try {
      const res = await fetchRoles()
      setRoles(res.data)
    } catch {
      setError('Failed to load roles.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRoles()
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    const name = newRole.trim()
    if (!name) return
    try {
      await createRole({ name })
      setNewRole('')
      setMessage(`Role "${name}" added.`)
      await loadRoles()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add role.')
    }
  }

  const handleDelete = async (role) => {
    setError('')
    setMessage('')
    try {
      await deleteRole(role.id)
      setMessage(`Role "${role.name}" deleted.`)
      await loadRoles()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete role.')
    }
  }

  return (
    <div className="card">
      <div className="section-title">Role Management</div>

      {error && <div className="message error">{error}</div>}
      {message && <div className="message success">{message}</div>}

      {/* Add role form */}
      <form onSubmit={handleAdd} className="add-role-form">
        <label style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontWeight: 600, color: '#334155' }}>
          New role name
          <input
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            placeholder="e.g. Product Manager"
          />
        </label>
        <button className="button primary" type="submit" style={{ alignSelf: 'flex-end' }}>
          Add role
        </button>
      </form>

      {/* Roles list */}
      {loading ? (
        <Loading />
      ) : roles.length === 0 ? (
        <div className="empty-state">No roles yet. Add one above.</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Role name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role) => (
                <tr key={role.id}>
                  <td>{role.name}</td>
                  <td>
                    <button className="button secondary" onClick={() => handleDelete(role)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
