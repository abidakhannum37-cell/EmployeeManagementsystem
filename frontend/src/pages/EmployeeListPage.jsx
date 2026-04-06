import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteEmployee, fetchEmployees } from '../services/api'
import EmployeeTable from '../components/EmployeeTable'
import ConfirmDialog from '../components/ConfirmDialog'
import Loading from '../components/Loading'

const ITEMS_PER_PAGE = 6

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('')
  const [page, setPage] = useState(1)
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const navigate = useNavigate()

  const loadEmployees = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetchEmployees()
      setEmployees(response.data)
    } catch (err) {
      setError('Failed to load employee list.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEmployees()
  }, [])

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch = employee.name.toLowerCase().includes(search.toLowerCase())
      const matchesDepartment = departmentFilter ? employee.department === departmentFilter : true
      return matchesSearch && matchesDepartment
    })
  }, [employees, search, departmentFilter])

  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / ITEMS_PER_PAGE))
  const currentEmployees = filteredEmployees.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const handleDelete = async () => {
    if (!selectedEmployee) {
      return
    }
    setShowConfirm(false)
    setLoading(true)
    try {
      await deleteEmployee(selectedEmployee.id)
      await loadEmployees()
    } catch (err) {
      setError('Unable to delete employee.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="section-title">Employee list</div>
      <div className="filter-row">
        <input
          type="search"
          placeholder="Search by name"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setPage(1)
          }}
        />
        <select
          value={departmentFilter}
          onChange={(event) => {
            setDepartmentFilter(event.target.value)
            setPage(1)
          }}
        >
          <option value="">All departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Product">Product</option>
          <option value="HR">HR</option>
          <option value="Sales">Sales</option>
          <option value="Finance">Finance</option>
        </select>
        <button className="button primary" onClick={() => navigate('/employees/add')}>
          Add employee
        </button>
      </div>

      {error && <div className="message error">{error}</div>}
      {loading ? (
        <Loading />
      ) : (
        <>
          <EmployeeTable
            employees={currentEmployees}
            onEdit={(id) => navigate(`/employees/edit/${id}`)}
            onDelete={(employee) => {
              setSelectedEmployee(employee)
              setShowConfirm(true)
            }}
          />

          <div className="pagination">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                className={`page-button ${page === index + 1 ? 'active' : ''}`}
                onClick={() => setPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </>
      )}

      {showConfirm && (
        <ConfirmDialog
          message={`Delete ${selectedEmployee?.name} from the employee list?`}
          onCancel={() => setShowConfirm(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  )
}
