import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { CartIcon } from '../components/Icons.jsx'

export default function Login() {
  const { saveToken, isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.username.trim() || !form.password) {
      setError('Please enter your username and password')
      return
    }
    setError('')
    setLoading(true)
    try {
      const { token } = await login(form.username.trim(), form.password)
      saveToken(token)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="login-page">
      <div className="login-image">
        <CartIcon width={220} height={220} strokeWidth={0.8} />
      </div>

      <div className="login-form-wrapper">
        {isLoggedIn ? (
          <div className="login-form">
            <h1>You are logged in</h1>
            <p>Welcome back to Exclusive.</p>
            <button className="btn" onClick={logout}>
              Log Out
            </button>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <h1>Log in to Exclusive</h1>
            <p>Enter your details below</p>
            <input
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              autoComplete="username"
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
            />
            {error && <p className="form-error">{error}</p>}
            <div className="login-actions">
              <button className="btn" type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Log In'}
              </button>
              <a href="#" className="forgot">
                Forget Password?
              </a>
            </div>
            <p className="login-hint">
              Demo account from FakeStoreAPI: <code>mor_2314</code> / <code>83r5^_</code>
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
