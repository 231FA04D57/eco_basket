import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'

import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

import Home from './pages/Home.jsx'
import ProductList from './pages/ProductList.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import OrderHistory from './pages/OrderHistory.jsx'
import OrderTracking from './pages/OrderTracking.jsx'

import { Toast } from './components/Toast.jsx'

export default function App() {
  const [toast, setToast] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handler = (e) => {
      if (e.detail?.type === 'info-login') {
        setToast('Please login to continue')
        navigate('/login')
      }

      if (e.detail?.type === 'toast' && e.detail.message) {
        setToast(e.detail.message)
      }
    }

    window.addEventListener('ecobasket', handler)
    return () => window.removeEventListener('ecobasket', handler)
  }, [navigate])

  return (
    <>
      {/* ✅ Top Navigation */}
      <Header />

      {/* ✅ Main Content */}
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/orders/:id" element={<OrderTracking />} />
        </Routes>
      </div>

      {/* ✅ Toast Notification */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* ✅ Footer (Always visible at the bottom) */}
      <Footer />
    </>
  )
}
