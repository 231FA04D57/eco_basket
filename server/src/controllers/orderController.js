import mongoose from 'mongoose'
import Order, { OrderStatus } from '../models/Order.js'
import Product from '../models/Product.js'
import { io } from '../index.js'

export const checkout = async (req, res) => {
  const { items, address } = req.body
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Cart empty' })
  if (!address) return res.status(400).json({ message: 'Address required' })

  const session = await mongoose.startSession()
  session.startTransaction()
  try {
    let total = 0
    const orderItems = []
    for (const it of items) {
      const product = await Product.findById(it.product).session(session)
      if (!product || product.stock < it.qty) throw new Error('Insufficient stock for a product')
      product.stock -= it.qty
      await product.save({ session })
      orderItems.push({ product: product._id, qty: it.qty, price: product.price })
      total += product.price * it.qty
    }
    const order = await Order.create([{
      user: req.user._id,
      items: orderItems,
      total,
      address,
      trackingHistory: [{ status: OrderStatus.PLACED }]
    }], { session })

    await session.commitTransaction()
    const created = order[0]
    io.to(`order_${created._id}`).emit('order:updated', { orderId: created._id.toString(), status: created.status, trackingHistory: created.trackingHistory })
    res.status(201).json(created)
  } catch (e) {
    await session.abortTransaction()
    res.status(400).json({ message: e.message })
  } finally {
    session.endSession()
  }
}

export const listOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
  res.json(orders)
}

export const getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id)
  if (!order) return res.status(404).json({ message: 'Not found' })
  if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' })
  res.json(order)
}

export const updateOrderStatus = async (req, res) => {
  const { status } = req.body
  const order = await Order.findById(req.params.id)
  if (!order) return res.status(404).json({ message: 'Not found' })
  order.status = status
  order.trackingHistory.push({ status })
  await order.save()
  io.to(`order_${order._id}`).emit('order:updated', { orderId: order._id.toString(), status: order.status, trackingHistory: order.trackingHistory })
  res.json(order)
}
