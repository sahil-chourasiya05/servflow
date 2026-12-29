import { Router } from 'express'
import {
    cancelOrder,
    completeOrder,
    confirmOrder,
    disputeOrder,
    listMyOrders,
    startOrder,
} from '@/controllers/orderController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'
import { authorizeRoles } from '@/middlewares/roleMiddleware.js'
import { reviewOrder } from '@/controllers/reviewController.js'
import { listOrderMessages, createOrderMessage, markOrderRead, getMyUnreadCount } from '@/controllers/chatController.js'
import { startOtpLimiter } from '@/middlewares/rateLimiters.js'

const router = Router()

router.get('/', authMiddleware, listMyOrders)
router.patch('/:orderId/start', authMiddleware, authorizeRoles('provider'), startOtpLimiter, startOrder)
router.patch('/:orderId/complete', authMiddleware, authorizeRoles('provider'), completeOrder)
router.patch('/:orderId/cancel', authMiddleware, cancelOrder)
router.post('/:orderId/review', authMiddleware, authorizeRoles('client'), reviewOrder)
router.get('/:orderId/messages', authMiddleware, listOrderMessages)
router.post('/:orderId/messages', authMiddleware, createOrderMessage)
router.get('/unread-count', authMiddleware, getMyUnreadCount)
router.post('/:orderId/messages/read', authMiddleware, markOrderRead)
router.patch('/:orderId/confirm', authMiddleware, authorizeRoles('client'), confirmOrder)
router.patch('/:orderId/dispute', authMiddleware, authorizeRoles('client'), disputeOrder)

export default router