import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../services/api.js'
import { useAuth } from '../hooks/useAuth.js'

export default function Signup(){
  const { login } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!name.trim()) return setError('Name required')
    const emailOk = /.+@.+\..+/.test(email)
    if (!emailOk) return setError('Invalid email')
    if (password.length < 6) return setError('Password too short')
    try {
      const res = await api('/auth/signup', { method: 'POST', body: { name, email, password } })
      login(res.user, res.token)
      window.dispatchEvent(new CustomEvent('ecobasket', { detail: { type: 'toast', message: 'Account created!' } }))
      navigate('/')
    } catch (e) { setError(e.message) }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h2>Signup</h2>

        <form onSubmit={onSubmit}>
          
          <label>Name</label>
          <input className="auth-input" value={name} onChange={e=>setName(e.target.value)} />

          <label>Email</label>
          <input className="auth-input" value={email} onChange={e=>setEmail(e.target.value)} />

          <label>Password</label>
          <input className="auth-input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />

          {error && <div style={{color:'crimson', marginBottom:10}}>{error}</div>}

          <button className="auth-btn" type="submit">Create account</button>
        </form>

        <p className="auth-text">Have an account? <Link to="/login">Login</Link></p>

      </div>
    </div>
  )
}
