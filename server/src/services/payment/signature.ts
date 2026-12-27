import { createHmac, timingSafeEqual } from 'node:crypto'
import { env } from '@/config/env.js'
import { ApiError } from '@/utils/ApiError.js'

export const assertPaymentSignature = (orderId: string, paymentId: string, signature: string): void => {
    const expected = Buffer.from(
        createHmac('sha256', env.RAZORPAY.keySecret).update(`${orderId}|${paymentId}`).digest('hex')
    )
    const actual = Buffer.from(signature)

    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
        throw ApiError.badRequest('Payment verification failed')
    }
}