import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { LoginResponse } from '../types/api'
import '../styles/Admin.css'

function AdminLogin() {
  const navigate = useNavigate()
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      })

      const data: LoginResponse = await res.json()

      if (res.ok && data.success) {
        // Store session
        sessionStorage.setItem('adminLoggedIn', 'true')
        sessionStorage.setItem('adminUser', credentials.username)
        navigate('/admin/dashboard')
      } else {
        setError(data.message || 'Invalid username or password')
      }
    } catch {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="login-logo">
            <i className="fa fa-shield-halved"></i>
          </div>
          <h1>Admin Panel</h1>
          <p>Drishti Digital Library</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              <i className="fa fa-exclamation-circle"></i>
              {error}
            </div>
          )}

          <div className="form-group">
            <label>
              <i className="fa fa-user"></i> Username
            </label>
            <input
              type="text"
              placeholder="Enter username"
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              required
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label>
              <i className="fa fa-lock"></i> Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <><i className="fa fa-spinner fa-spin"></i> Logging in...</>
            ) : (
              <><i className="fa fa-sign-in-alt"></i> Login</>
            )}
          </button>
        </form>

        <div className="login-footer">
          <a href="/">
            <i className="fa fa-arrow-left"></i> Back to Website
          </a>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
