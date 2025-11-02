import React, { useEffect } from 'react'
export function Toast({ message, onClose }){
  useEffect(()=>{ const t=setTimeout(onClose,2500); return ()=>clearTimeout(t) },[onClose])
  return <div className="toast">{message}</div>
}
