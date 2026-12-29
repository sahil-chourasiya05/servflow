import { Router } from 'express'
import { getMyEarnings } from '@/controllers/earningController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'
import { authorizeRoles } from '@/middlewares/roleMiddleware.js'

const router = Router()

router.get('/', authMiddleware, authorizeRoles('provider'), getMyEarnings)

export default router