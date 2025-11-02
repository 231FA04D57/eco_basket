import { Router } from 'express'
import { listProducts, getProduct, createProduct } from '../controllers/productController.js'
import { auth, adminAuth } from '../middleware/auth.js'

const router = Router()
router.get('/', listProducts)
router.get('/:id', getProduct)
router.post('/', auth, adminAuth, createProduct)
export default router
