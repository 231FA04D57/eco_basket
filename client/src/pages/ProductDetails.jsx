import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../services/api.js'
import { useCart } from '../hooks/useCart.js'

export default function ProductDetails() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const { add } = useCart()

  useEffect(() => {
    (async () => setP(await api(`/products/${id}`)))()
  }, [id])

  if (!p) return <div>Loading...</div>

  return (
    <div className="product-card" style={{ maxWidth: 500, margin: "30px auto" }}>
      <h3>{p.name}</h3>
      <p>{p.description}</p>
      <p>${p.price?.toFixed(2)}</p>

      <button className="btn btn-primary" onClick={() => add(p, 1)}>
        Add to cart
      </button>
    </div>
  )
}
