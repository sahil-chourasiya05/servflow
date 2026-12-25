import { Router } from 'express'
import { getMyActivity, markActivitySeen } from '@/controllers/activityController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'

const router = Router()

router.get('/', authMiddleware, getMyActivity)
router.patch('/seen', authMiddleware, markActivitySeen)

export default router