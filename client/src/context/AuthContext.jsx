import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthCtx = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('eb_user')||'null'))
  const [token, setToken] = useState(() => localStorage.getItem('eb_token'))

  useEffect(()=>{ user?localStorage.setItem('eb_user', JSON.stringify(user)):localStorage.removeItem('eb_user') },[user])
  useEffect(()=>{ token?localStorage.setItem('eb_token', token):localStorage.removeItem('eb_token') },[token])

  const login = (u,t) => { setUser(u); setToken(t) }
  const logout = () => { setUser(null); setToken(null) }

  return <AuthCtx.Provider value={{ user, token, login, logout }}>{children}</AuthCtx.Provider>
}

export function useAuth(){ return useContext(AuthCtx) }
