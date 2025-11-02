import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api.js'
import { useCart } from '../hooks/useCart.js'

export default function ProductList() {
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const [data, setData] = useState({ items: [], pages: 1 })
  const { add } = useCart()

  useEffect(() => {
    (async () => {
      try {
        const res = await api(`/products?q=${encodeURIComponent(q)}&page=${page}&limit=20`)
        setData(res)
      } catch (err) {
        console.error("API ERROR:", err.message)
      }
    })()
  }, [q, page])

  return (
    <div>

      {/* ✅ Search Bar */}
      <div className="search-container">
        <input
          className="search-input"
          placeholder="Search"
          value={q}
          onChange={e => {
            setPage(1)
            setQ(e.target.value)
          }}
        />
      </div>

      {/* ✅ Product Grid */}
      <div className="product-grid">
        {data.items.map(p => (
          <div className="product-card" key={p._id}>

            {/* ✅ Product Image */}
            <img
              src={p.image}
              alt={p.name}
              className="product-img"
              onError={(e) => e.target.src = "/placeholder.jpg"} // fallback image
            />

            <h3>{p.name}</h3>
            <p>${p.price.toFixed(2)}</p>

            <div className="card-buttons">
              <Link className="btn btn-outline" to={`/products/${p._id}`}>
                Details
              </Link>

              <button
                className="btn btn-primary"
                onClick={() => add(p, 1)}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Pagination */}
      <div className="pagination">
        <button
          disabled={page <= 1}
          onClick={() => setPage(p => p - 1)}
        >
          Prev
        </button>

        <span className="pagination-info">
          Page {page} / {data.pages}
        </span>

        <button
          disabled={page >= data.pages}
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}
