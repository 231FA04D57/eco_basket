import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api.js'
import { useAuth } from '../hooks/useAuth.js'

export default function OrderHistory(){
  const { user, token } = useAuth()
  const [orders, setOrders] = useState([])
  const [error, setError] = useState(null)

  useEffect(()=>{ (async()=>{
    if (!user) {
      window.dispatchEvent(new CustomEvent('ecobasket', { detail: { type: 'info-login' } }))
      return
    }
    try {
      const res = await api('/orders', { token })
      setOrders(res)
    } catch(e) { setError(e.message) }
  })() },[user, token])

  if (!user) return null

  return (
    <div>
      <h3>Your Orders</h3>
      {error && <div style={{color:'crimson'}}>{error}</div>}
      {orders.length===0 && <div>No orders yet.</div>}
      <div className="grid">
        {orders.map(o => (
          <div className="card" key={o._id}>
            <div>#{o._id.slice(-6)}</div>
            <div>Status: {o.status}</div>
            <div>Total: ${o.total.toFixed(2)}</div>
            <Link className="btn" to={`/orders/${o._id}`}>Track</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
