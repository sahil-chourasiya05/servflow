import { Router } from 'express'
import {
    register,
    login,
    getMe,
    logout,
    completePasswordReset,
    confirmEmail,
    requestPasswordReset,
    resendVerificationCode,
    updateMyProfile,
    changeMyPassword,
} from '@/controllers/authController.js'
import { authMiddleware } from '@/middlewares/authMiddleware.js'

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.get('/me', authMiddleware, getMe)
router.post('/logout', logout)
router.post('/verify-email', confirmEmail)
router.post('/resend-verification', resendVerificationCode)
router.post('/forgot-password', requestPasswordReset)
router.post('/reset-password', completePasswordReset)
router.patch('/me', authMiddleware, updateMyProfile)
router.patch('/password', authMiddleware, changeMyPassword)

export default router