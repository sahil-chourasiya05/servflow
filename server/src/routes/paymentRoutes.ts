import { Router } from 'express'
import { confirmPayment, createPayment, releasePayment, retryRefund } from '@/controllers/paymentController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'
import { authorizeRoles } from '@/middlewares/roleMiddleware.js'

const router = Router()

router.use(authMiddleware, authorizeRoles('client'))
router.post('/order', createPayment)
router.post('/verify', confirmPayment)
router.post('/release', releasePayment)
router.post('/refund', retryRefund)

export default router