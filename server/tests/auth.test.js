import request from 'supertest'
import mongoose from 'mongoose'
import app, { io } from '../src/index.js'
import User from '../src/models/User.js'

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecobasket_test')
})

afterAll(async () => {
  await User.deleteMany({})
  await mongoose.connection.close()
  io.close()
})

test('signup and login', async () => {
  const signup = await request(app).post('/api/auth/signup').send({ name: 'Test', email: 't1@example.com', password: 'Password1!' })
  expect(signup.status).toBe(200)
  expect(signup.body.token).toBeDefined()

  const login = await request(app).post('/api/auth/login').send({ email: 't1@example.com', password: 'Password1!' })
  expect(login.status).toBe(200)
  expect(login.body.token).toBeDefined()
})
