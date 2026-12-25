import { createHmac, timingSafeEqual } from 'node:crypto'
import { env } from '@/config/env.js'
import { Payment } from '@/models/Payment.js'
import { ApiError } from '@/utils/ApiError.js'
import { settlePayment } from './settlePayment.js'

export const verifyPayment = async (clientId: string, orderId: unknown, paymentId: unknown, signature: unknown) => {
    if (typeof orderId !== 'string' || typeof paymentId !== 'string' || typeof signature !== 'string') {
        throw ApiError.badRequest('Payment details are missing')
    }

    const payment = await Payment.findOne({ razorpayOrderId: orderId, client: clientId })
    if (!payment) throw ApiError.notFound('Payment not found')

    const expected = Buffer.from(
        createHmac('sha256', env.RAZORPAY.keySecret).update(`${payment.razorpayOrderId}|${paymentId}`).digest('hex')
    )
    const actual = Buffer.from(signature)

    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
        throw ApiError.badRequest('Payment verification failed')
    }

    return settlePayment(payment, paymentId)
}