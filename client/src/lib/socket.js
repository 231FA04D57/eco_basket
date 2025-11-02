import { io } from 'socket.io-client'

let socket
export function getSocket(){
  if (!socket) {
    const api = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'
    const base = api.replace(/\/api\/?$/, '')
    socket = io(base, { withCredentials: true })
  }
  return socket
}
