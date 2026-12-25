import { Router } from 'express'
import { confirmPayment, createPayment, releasePayment } from '@/controllers/paymentController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'
import { authorizeRoles } from '@/middlewares/roleMiddleware.js'

const router = Router()

router.use(authMiddleware, authorizeRoles('client'))
router.post('/order', createPayment)
router.post('/verify', confirmPayment)
router.post('/release', releasePayment)

export default router