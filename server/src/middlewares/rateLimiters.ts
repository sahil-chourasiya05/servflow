import rateLimit from 'express-rate-limit'
import { START_OTP_MAX_ATTEMPTS, START_OTP_WINDOW_MS } from '@/constants/order.js'

export const geocodeLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message: 'Too many requests. Please try again in a minute.' },
})

export const startOtpLimiter = rateLimit({
    windowMs: START_OTP_WINDOW_MS,
    limit: START_OTP_MAX_ATTEMPTS,
    skipSuccessfulRequests: true,
    keyGenerator: (req) => `${req.user!.id}:${req.params.orderId}`,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message: 'Too many incorrect attempts. Try again in 15 minutes.' },
})

export const assistantLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message: 'Too many messages. Try again in 15 minutes.' },
})

export const assistantDailyLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000,
    limit: 400,
    keyGenerator: () => 'all',
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message: 'The assistant has reached today\'s limit. Please try again tomorrow.' },
})

const createAuthLimiter = (limit: number, skipSuccessfulRequests: boolean) =>
    rateLimit({
        windowMs: 15 * 60 * 1000,
        limit,
        skipSuccessfulRequests,
        standardHeaders: 'draft-7',
        legacyHeaders: false,
        message: { success: false, message: 'Too many attempts. Try again in 15 minutes.' },
    })

export const loginLimiter = createAuthLimiter(10, true)
export const otpLimiter = createAuthLimiter(10, true)
export const mailLimiter = createAuthLimiter(5, false)