import { assertPaymentSignature } from './signature.js'
import { Payment } from '@/models/Payment.js'
import { ApiError } from '@/utils/ApiError.js'
import { settlePayment } from './settlePayment.js'

export const verifyPayment = async (clientId: string, orderId: unknown, paymentId: unknown, signature: unknown) => {
    if (typeof orderId !== 'string' || typeof paymentId !== 'string' || typeof signature !== 'string') {
        throw ApiError.badRequest('Payment details are missing')
    }

    const payment = await Payment.findOne({ razorpayOrderId: orderId, client: clientId })
    if (!payment) throw ApiError.notFound('Payment not found')

    assertPaymentSignature(payment.razorpayOrderId, paymentId, signature)

    return settlePayment(payment, paymentId)
}