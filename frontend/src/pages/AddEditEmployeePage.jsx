import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createEmployee, fetchEmployee, updateEmployee } from '../services/api'
import EmployeeForm from '../components/EmployeeForm'
import Loading from '../components/Loading'

export default function AddEditEmployeePage() {
  const { id } = useParams()
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(Boolean(id))
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (!id) {
      setLoading(false)
      return
    }

    const loadEmployee = async () => {
      try {
        const response = await fetchEmployee(id)
        setEmployee(response.data)
      } catch (err) {
        setError('Employee not found.')
      } finally {
        setLoading(false)
      }
    }

    loadEmployee()
  }, [id])

  const handleSubmit = async (formData) => {
    setError('')
    setMessage('')
    setLoading(true)

    try {
      if (id) {
        await updateEmployee(id, formData)
        setMessage('Employee updated successfully.')
      } else {
        await createEmployee(formData)
        setMessage('Employee added successfully.')
      }
      navigate('/employees')
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to save employee.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="section-title">{id ? 'Edit employee' : 'Add employee'}</div>
      {error && <div className="message error">{error}</div>}
      {message && <div className="message success">{message}</div>}
      {loading ? (
        <Loading />
      ) : (
        <EmployeeForm
          initialData={employee || {}}
          onSubmit={handleSubmit}
          submitLabel={id ? 'Save changes' : 'Create employee'}
        />
      )}
      <button className="button secondary" style={{ marginTop: '1rem' }} onClick={() => navigate('/employees')}>
        Back to list
      </button>
    </div>
  )
}
