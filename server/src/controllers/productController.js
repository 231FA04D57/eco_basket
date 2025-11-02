import Product from '../models/Product.js'

export const listProducts = async (req, res) => {
  const { q = '', category, page = 1, limit = 12 } = req.query
  const filter = {}
  if (q) filter.name = { $regex: q, $options: 'i' }
  if (category) filter.category = category
  const skip = (Number(page) - 1) * Number(limit)
  const [items, total] = await Promise.all([
    Product.find(filter).skip(skip).limit(Number(limit)),
    Product.countDocuments(filter)
  ])
  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) })
}

export const getProduct = async (req, res) => {
  const p = await Product.findById(req.params.id)
  if (!p) return res.status(404).json({ message: 'Product not found' })
  res.json(p)
}

export const createProduct = async (req, res) => {
  const prod = await Product.create(req.body)
  res.status(201).json(prod)
}
