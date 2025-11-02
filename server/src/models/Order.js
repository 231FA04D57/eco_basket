import mongoose from 'mongoose'

export const OrderStatus = Object.freeze({
  PLACED: 'PLACED',
  CONFIRMED: 'CONFIRMED',
  PREPARING: 'PREPARING',
  OUT_FOR_DELIVERY: 'OUT_FOR_DELIVERY',
  DELIVERED: 'DELIVERED'
})

const trackingSchema = new mongoose.Schema({
  status: { type: String, enum: Object.values(OrderStatus), required: true },
  timestamp: { type: Date, default: Date.now }
}, { _id: false })

const itemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 }
}, { _id: false })

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [itemSchema],
  total: { type: Number, required: true, min: 0 },
  address: { type: String, required: true },
  status: { type: String, enum: Object.values(OrderStatus), default: OrderStatus.PLACED },
  trackingHistory: [trackingSchema]
}, { timestamps: true })

export default mongoose.model('Order', orderSchema)
