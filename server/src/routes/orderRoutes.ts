import { Router } from 'express'
import {
    cancelOrder,
    completeOrder,
    listMyOrders,
    startOrder,
} from '@/controllers/orderController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'
import { authorizeRoles } from '@/middlewares/roleMiddleware.js'

const router = Router()

router.get('/', authMiddleware, listMyOrders)
router.patch('/:orderId/start', authMiddleware, authorizeRoles('provider'), startOrder)
router.patch('/:orderId/complete', authMiddleware, authorizeRoles('provider'), completeOrder)
router.patch('/:orderId/cancel', authMiddleware, cancelOrder)

export default router