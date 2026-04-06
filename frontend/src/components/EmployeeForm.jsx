import { useState, useEffect } from 'react'
import { fetchRoles } from '../services/api'

const defaultState = {
  name: '',
  email: '',
  department: '',
  role: '',
}

export default function EmployeeForm({ initialData = {}, onSubmit, submitLabel }) {
  const [formData, setFormData] = useState(defaultState)
  const [roles, setRoles] = useState([])
  const [error, setError] = useState('')

  // Load available roles from the backend
  useEffect(() => {
    fetchRoles()
      .then((res) => setRoles(res.data))
      .catch(() => setError('Could not load roles. Please check your connection.'))
  }, [])

  // Populate form when editing an existing employee
  useEffect(() => {
    if (initialData && Object.keys(initialData).length) {
      setFormData({
        name: initialData.name || '',
        email: initialData.email || '',
        department: initialData.department || '',
        role: initialData.role || '',
      })
    }
  }, [initialData])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formData.name || !formData.email || !formData.department || !formData.role) {
      setError('All fields are required.')
      return
    }
    setError('')
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="message error">{error}</div>}
      <div className="form-row">
        <label>
          Full name
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Jane Doe" />
        </label>
        <label>
          Email address
          <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="jane@company.com" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Department
          <select name="department" value={formData.department} onChange={handleChange}>
            <option value="">Select department</option>
            <option value="Engineering">Engineering</option>
            <option value="Product">Product</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
            <option value="Finance">Finance</option>
          </select>
        </label>
        <label>
          Role
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="">Select role</option>
            {roles.map((r) => (
              <option key={r.id} value={r.name}>{r.name}</option>
            ))}
            {/* If employee has a role that was later deleted, keep it visible */}
            {formData.role && !roles.find((r) => r.name === formData.role) && (
              <option value={formData.role}>{formData.role} (removed)</option>
            )}
          </select>
        </label>
      </div>
      <button className="button primary" type="submit">
        {submitLabel}
      </button>
    </form>
  )
}
