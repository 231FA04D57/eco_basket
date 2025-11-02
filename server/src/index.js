import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import path from 'path'
import http from 'http'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import { Server } from 'socket.io'

import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'
import orderRoutes from './routes/orders.js'
import { errorHandler, notFound } from './middleware/error.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.join(__dirname, '../.env') })

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))

app.get('/api/health', (req, res) => res.json({ ok: true }))
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api', orderRoutes)

app.use(notFound)
app.use(errorHandler)

const server = http.createServer(app)
export const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', methods: ['GET', 'POST'], credentials: true }
})

io.on('connection', (socket) => {
  socket.on('joinOrder', (orderId) => {
    socket.join(`order_${orderId}`)
  })
})

const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecobasket'

if (process.env.NODE_ENV !== 'test') {
  mongoose.connect(MONGO_URI).then(() => {
    server.listen(PORT, () => console.log(`Server running on ${PORT}`))
  }).catch(err => {
    console.error('Mongo connection error', err)
    process.exit(1)
  })
}

export default app
