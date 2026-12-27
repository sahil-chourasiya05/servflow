import { Router } from 'express'
import {
    createSubscriptionOrder,
    getSubscription,
    verifySubscription,
} from '@/controllers/subscriptionController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'
import { authorizeRoles } from '@/middlewares/roleMiddleware.js'

const router = Router()

router.use(authMiddleware, authorizeRoles('client'))
router.get('/', getSubscription)
router.post('/order', createSubscriptionOrder)
router.post('/verify', verifySubscription)

export default router