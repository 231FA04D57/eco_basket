import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3>EcoBasket</h3>
          <p>Fresh. Organic. Delivered.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/products">Products</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@ecobasket.com</p>
          <p>Phone: +91 9441101111</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} EcoBasket. All rights reserved.
      </div>
    </footer>
  );
}
