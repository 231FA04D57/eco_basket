import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'

export default function Cart() {
  const { cart, remove, total } = useCart()

  return (
    <div className="cart-container">
      <div className="cart-box">
        <h2 className="cart-title">Your Cart</h2>

        {cart.length === 0 && (
          <p className="empty-cart">Your cart is empty.</p>
        )}

        {cart.map(it => (
          <div key={it.product} className="cart-item">
            <div>
              <div className="cart-item-name">{it.name}</div>
              <div className="cart-item-price">
                Qty: {it.qty} × ${it.price.toFixed(2)}
              </div>
            </div>

            <button className="cart-remove-btn" onClick={() => remove(it.product)}>
              Remove
            </button>
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <hr className="cart-divider" />

            <div className="cart-summary">
              <div className="cart-total">Total: ${total.toFixed(2)}</div>

              <Link className="checkout-btn" to="/checkout">
                Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
