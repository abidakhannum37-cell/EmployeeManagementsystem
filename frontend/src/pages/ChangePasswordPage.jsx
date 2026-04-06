import { useState } from 'react'
import { changePassword } from '../services/api'

export default function ChangePasswordPage() {
  const [form, setForm] = useState({ current_password: '', new_password: '', confirm_password: '' })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!form.current_password || !form.new_password || !form.confirm_password) {
      setError('All fields are required.')
      return
    }
    if (form.new_password !== form.confirm_password) {
      setError('New passwords do not match.')
      return
    }
    if (form.new_password.length < 6) {
      setError('New password must be at least 6 characters.')
      return
    }

    setLoading(true)
    try {
      await changePassword({ current_password: form.current_password, new_password: form.new_password })
      setMessage('Password updated successfully.')
      setForm({ current_password: '', new_password: '', confirm_password: '' })
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card" style={{ maxWidth: 480, margin: '0 auto' }}>
      <div className="section-title">Change Password</div>

      {error && <div className="message error">{error}</div>}
      {message && <div className="message success">{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            Current password
            <input type="password" name="current_password" value={form.current_password} onChange={handleChange} />
          </label>
        </div>
        <div className="form-row">
          <label>
            New password
            <input type="password" name="new_password" value={form.new_password} onChange={handleChange} />
          </label>
        </div>
        <div className="form-row">
          <label>
            Confirm new password
            <input type="password" name="confirm_password" value={form.confirm_password} onChange={handleChange} />
          </label>
        </div>
        <button className="button primary" type="submit" disabled={loading}>
          {loading ? 'Updating...' : 'Update password'}
        </button>
      </form>
    </div>
  )
}
