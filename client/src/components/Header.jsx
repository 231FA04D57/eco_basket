import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";
import "./Header.css";

export default function Header() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-inner">

        {/* ✅ Logo */}
        <Link to="/" className="logo">
          EcoBasket
        </Link>

        {/* ✅ Left menu */}
        <nav className="nav-left">
          <Link to="/products"
            className={`nav-item ${location.pathname === "/products" ? "active" : ""}`}>
            Products
          </Link>

          <Link to="/orders"
            className={`nav-item ${location.pathname === "/orders" ? "active" : ""}`}>
            Orders
          </Link>

          <Link to="/cart"
            className={`nav-item ${location.pathname === "/cart" ? "active" : ""}`}>
            Cart({cartCount})
          </Link>
        </nav>

        {/* ✅ Right side buttons */}
        <div className="auth-section">
          {!user ? (
            <>
              <Link
                to="/login"
                className={`auth-btn ${location.pathname === "/login" ? "auth-active" : ""}`}
              >
                Login
              </Link>

              <Link
                to="/signup"
                className={`auth-btn filled ${location.pathname === "/signup" ? "auth-active" : ""}`}
              >
                Register
              </Link>
            </>
          ) : (
            <button className="auth-btn filled" onClick={logout}>
              Logout
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
