import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:5000',
  headers: { 'Content-Type': 'application/json' },
})

// Auth
export const login = (credentials) => api.post('/login', credentials)
export const changePassword = (data) => api.post('/change-password', data)

// Employees
export const fetchEmployees = () => api.get('/employees')
export const fetchEmployee = (id) => api.get(`/employees/${id}`)
export const createEmployee = (employee) => api.post('/employees', employee)
export const updateEmployee = (id, employee) => api.put(`/employees/${id}`, employee)
export const deleteEmployee = (id) => api.delete(`/employees/${id}`)

// Roles
export const fetchRoles = () => api.get('/roles')
export const createRole = (data) => api.post('/roles', data)
export const deleteRole = (id) => api.delete(`/roles/${id}`)
