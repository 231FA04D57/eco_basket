import React, { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../services/api.js'
import { useAuth } from '../hooks/useAuth.js'
import { getSocket } from '../lib/socket.js'

const STEPS = ['PLACED','CONFIRMED','PREPARING','OUT_FOR_DELIVERY','DELIVERED']

export default function OrderTracking(){
  const { id } = useParams()
  const { user, token } = useAuth()
  const [order, setOrder] = useState(null)
  const [error, setError] = useState(null)

  const activeIndex = useMemo(()=>{
    const idx = STEPS.indexOf(order?.status)
    return idx === -1 ? 0 : idx
  },[order])

  useEffect(()=>{ (async()=>{
    if (!user) {
      window.dispatchEvent(new CustomEvent('ecobasket', { detail: { type: 'info-login' } }))
      return
    }
    try {
      const o = await api(`/orders/${id}`, { token })
      setOrder(o)
      const socket = getSocket()
      socket.emit('joinOrder', id)
      const handler = (payload) => {
        if (payload.orderId === id) {
          setOrder(prev => ({ ...(prev||{}), status: payload.status, trackingHistory: payload.trackingHistory }))
          window.dispatchEvent(new CustomEvent('ecobasket', { detail: { type: 'toast', message: `Order ${payload.status}` } }))
        }
      }
      socket.on('order:updated', handler)
      return () => socket.off('order:updated', handler)
    } catch (e) { setError(e.message) }
  })() },[id, token, user])

  if (!user) return null
  if (error) return <div className="card" style={{color:'crimson'}}>{error}</div>
  if (!order) return <div>Loading...</div>

  return (
    <div className="card">
      <h3>Tracking Order #{order._id.slice(-6)}</h3>
      <div className="progress">
        {STEPS.map((s, i) => (
          <div key={s} className={`step ${i<=activeIndex ? 'active' : ''}`} title={s}></div>
        ))}
      </div>
      <div style={{marginTop:8}}>Current Status: <strong>{order.status}</strong></div>
      <div style={{marginTop:8}}>
        <h4>History</h4>
        <ul>
          {order.trackingHistory?.map((h, idx) => (
            <li key={idx}>{h.status} — {new Date(h.timestamp).toLocaleString()}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
