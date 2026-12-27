import { Types } from 'mongoose'
import { Order } from '@/models/Order.js'
import { Payment } from '@/models/Payment.js'
import { ApiError } from '@/utils/ApiError.js'
import { refundPayment } from './refundPayment.js'

export const refundOrder = async (orderId: string): Promise<boolean> => {
    const payment = await Payment.findOne({ order: orderId, status: 'paid' })
    if (!payment?.razorpayPaymentId) return false

    const refunded = await refundPayment(payment, payment.razorpayPaymentId)
    if (refunded) await Order.updateOne({ _id: orderId }, { paymentStatus: 'refunded' })

    return refunded
}

export const retryOrderRefund = async (orderId: string, clientId: string): Promise<void> => {
    if (!Types.ObjectId.isValid(orderId)) throw ApiError.badRequest('Invalid order id')

    const order = await Order.exists({ _id: orderId, client: clientId, status: 'cancelled' })
    if (!order) throw ApiError.notFound('Cancelled order not found')

    if (!(await refundOrder(orderId))) throw ApiError.badRequest('No refund is pending for this order')
}