import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const sign = (user) => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })

export const signup = async (req, res) => {
  const { name, email, password } = req.body
  if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' })
  const exists = await User.findOne({ email })
  if (exists) return res.status(400).json({ message: 'Email already in use' })
  const user = await User.create({ name, email, password })
  const token = sign(user)
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } })
}

export const login = async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if (!user) return res.status(400).json({ message: 'Invalid credentials' })
  const ok = await user.comparePassword(password)
  if (!ok) return res.status(400).json({ message: 'Invalid credentials' })
  const token = sign(user)
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } })
}
