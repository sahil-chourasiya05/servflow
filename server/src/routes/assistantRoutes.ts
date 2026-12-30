import { Router } from 'express'
import { authMiddleware } from '@/middlewares/authMiddleware.js'
import { assistantLimiter } from '@/middlewares/rateLimiters.js'
import { chatWithAssistant } from '@/controllers/assistantController.js'

const router = Router()

router.post('/chat', authMiddleware, assistantLimiter, chatWithAssistant)

export default router