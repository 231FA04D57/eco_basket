import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../services/api.js'
import { useAuth } from '../hooks/useAuth.js'

export default function Login(){
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    const emailOk = /.+@.+\..+/.test(email)
    if (!emailOk) return setError('Invalid email')
    if (password.length < 6) return setError('Password too short')

    try {
      const res = await api('/auth/login', { method: 'POST', body: { email, password } })
      login(res.user, res.token)
      window.dispatchEvent(new CustomEvent('ecobasket', { detail: { type: 'toast', message: 'Welcome back!' } }))
      navigate('/')
    } catch (e) { setError(e.message) }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <form onSubmit={onSubmit}>
          <label>Email</label>
          <input
            id="email"
            className="auth-input"
            value={email}
            onChange={e=>setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            id="password"
            className="auth-input"
            type="password"
            value={password}
            onChange={e=>setPassword(e.target.value)}
          />

          {error && <div style={{ color:'crimson', marginBottom: 10 }}>{error}</div>}

          <button className="auth-btn" type="submit">Login</button>
        </form>

        <p className="auth-text">
          No account? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  )
}
