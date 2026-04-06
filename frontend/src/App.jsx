import { useEffect, useState } from 'react'
import { NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import EmployeeListPage from './pages/EmployeeListPage'
import AddEditEmployeePage from './pages/AddEditEmployeePage'
import RoleManagementPage from './pages/RoleManagementPage'
import ChangePasswordPage from './pages/ChangePasswordPage'
import './App.css'

// Defined outside App so React doesn't treat it as a new component type on every render
function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }
  return children
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    setIsAuthenticated(localStorage.getItem('ems_auth') === 'true')
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('ems_auth')
    setIsAuthenticated(false)
    navigate('/')
  }

  return (
    <div className="app-shell">
      <header className="header-bar">
        <div className="brand">EMS</div>
        {isAuthenticated && (
          <nav className="nav-links">
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/employees">Employees</NavLink>
            <NavLink to="/roles">Roles</NavLink>
            <NavLink to="/change-password">Change Password</NavLink>
            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </nav>
        )}
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<LoginPage onLogin={() => setIsAuthenticated(true)} />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employees"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <EmployeeListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employees/add"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <AddEditEmployeePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employees/edit/:id"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <AddEditEmployeePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roles"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <RoleManagementPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/change-password"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <ChangePasswordPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
