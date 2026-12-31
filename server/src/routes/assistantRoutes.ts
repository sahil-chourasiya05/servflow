import { Router } from 'express'
import { optionalAuth } from '@/middlewares/authMiddleware.js'
import { assistantDailyLimiter, assistantLimiter } from '@/middlewares/rateLimiters.js'
import { chatWithAssistant } from '@/controllers/assistantController.js'

const router = Router()

router.post('/chat', optionalAuth, assistantLimiter, assistantDailyLimiter, chatWithAssistant)

export default router