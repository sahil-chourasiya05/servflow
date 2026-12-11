import { Router } from 'express'
import {
    cancelOrder,
    completeOrder,
    listMyOrders,
    startOrder,
} from '@/controllers/orderController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'
import { authorizeRoles } from '@/middlewares/roleMiddleware.js'
import { reviewOrder } from '@/controllers/reviewController.js'
import { listOrderMessages, createOrderMessage } from '@/controllers/chatController.js'

const router = Router()

router.get('/', authMiddleware, listMyOrders)
router.patch('/:orderId/start', authMiddleware, authorizeRoles('provider'), startOrder)
router.patch('/:orderId/complete', authMiddleware, authorizeRoles('provider'), completeOrder)
router.patch('/:orderId/cancel', authMiddleware, cancelOrder)
router.post('/:orderId/review', authMiddleware, authorizeRoles('client'), reviewOrder)
router.get('/:orderId/messages', authMiddleware, listOrderMessages)
router.post('/:orderId/messages', authMiddleware, createOrderMessage)

export default router