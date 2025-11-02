import { Router } from 'express'
import { auth, adminAuth } from '../middleware/auth.js'
import { checkout, listOrders, getOrder, updateOrderStatus } from '../controllers/orderController.js'

const router = Router()
router.post('/cart/checkout', auth, checkout)
router.get('/orders', auth, listOrders)
router.get('/orders/:id', auth, getOrder)
router.post('/orders/:id/status', auth, adminAuth, updateOrderStatus)
export default router
