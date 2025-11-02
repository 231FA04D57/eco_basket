import React, { createContext, useContext, useEffect, useState } from 'react'

const CartCtx = createContext(null)

export function CartProvider({ children }){
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('eb_cart')||'[]'))
  useEffect(()=>{ localStorage.setItem('eb_cart', JSON.stringify(cart)) },[cart])

  const add = (prod, qty=1) => {
    setCart(prev=>{
      const existing = prev.find(p=>p.product===prod._id)
      if (existing) return prev.map(p=>p.product===prod._id?{...p, qty:p.qty+qty}:p)
      return [...prev, { product: prod._id, name: prod.name, price: prod.price, qty }]
    })
  }
  const remove = (id) => setCart(prev=>prev.filter(p=>p.product!==id))
  const clear = () => setCart([])
  const cartCount = cart.reduce((a,b)=>a+b.qty,0)
  const total = cart.reduce((a,b)=>a+b.qty*b.price,0)

  return (
    <CartCtx.Provider value={{ cart, add, remove, clear, cartCount, total }}>
      {children}
    </CartCtx.Provider>
  )
}

export function useCart(){ return useContext(CartCtx) }
