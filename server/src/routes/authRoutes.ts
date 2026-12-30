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
import { loginLimiter, mailLimiter, otpLimiter } from '@/middlewares/rateLimiters.js'

const router = Router()

router.post('/register', mailLimiter, register)
router.post('/login', loginLimiter, login)
router.get('/me', authMiddleware, getMe)
router.post('/logout', logout)
router.post('/verify-email', otpLimiter, confirmEmail)
router.post('/resend-verification', mailLimiter, resendVerificationCode)
router.post('/forgot-password', mailLimiter, requestPasswordReset)
router.post('/reset-password', otpLimiter, completePasswordReset)
router.patch('/me', authMiddleware, updateMyProfile)
router.patch('/password', authMiddleware, loginLimiter, changeMyPassword)

export default router