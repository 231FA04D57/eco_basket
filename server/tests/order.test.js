import request from 'supertest'
import mongoose from 'mongoose'
import app, { io } from '../src/index.js'
import User from '../src/models/User.js'
import Product from '../src/models/Product.js'

let token

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecobasket_test')
  await User.deleteMany({})
  await Product.deleteMany({})
  await request(app).post('/api/auth/signup').send({ name: 'U', email: 'u@u.com', password: 'Pass123!' })
  const login = await request(app).post('/api/auth/login').send({ email: 'u@u.com', password: 'Pass123!' })
  token = login.body.token
  await Product.create({ name: 'P1', price: 10, stock: 5, category: 'c' })
})

afterAll(async () => {
  await mongoose.connection.dropDatabase()
  await mongoose.connection.close()
  io.close()
})

test('checkout creates order and decrements stock', async () => {
  const prod = await Product.findOne({ name: 'P1' })
  const res = await request(app)
    .post('/api/cart/checkout')
    .set('Authorization', `Bearer ${token}`)
    .send({ items: [{ product: prod._id, qty: 2 }], address: 'Somewhere' })
  expect(res.status).toBe(201)
  const updated = await Product.findById(prod._id)
  expect(updated.stock).toBe(3)
})
