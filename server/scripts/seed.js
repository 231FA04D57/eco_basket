import dotenv from 'dotenv'
import mongoose from 'mongoose'
import User from '../src/models/User.js'
import Product from '../src/models/Product.js'

dotenv.config()

const run = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecobasket'
  console.log('Seeding using MONGO_URI:', uri)
  await mongoose.connect(uri)
  console.log('Connected')
  await User.deleteMany({})
  await Product.deleteMany({})

  const admin = await User.create({
    name: 'Admin',
    email: process.env.ADMIN_EMAIL || 'admin@ecobasket.com',
    password: process.env.ADMIN_PASSWORD || 'Admin@123',
    role: 'admin'
  })

  const products = await Product.insertMany([
    { name: 'Apple', description: 'Fresh apples', price: 2.5, imageURL: '', stock: 100, category: 'fruits' },
    { name: 'Banana', description: 'Ripe bananas', price: 1.2, imageURL: '', stock: 120, category: 'fruits' },
    { name: 'Milk', description: 'Dairy milk 1L', price: 1.5, imageURL: '', stock: 60, category: 'dairy' }
  ])

  console.log('Seeded:', { admin: admin.email, products: products.length })
  await mongoose.disconnect()
}

run().catch(e => { console.error(e); process.exit(1) })
