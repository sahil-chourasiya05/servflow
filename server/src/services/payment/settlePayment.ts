import { Payment } from '@/models/Payment.js'
import { acceptBid } from '@/services/bid/acceptBid.js'
import type { IPayment } from '@/types/index.js'
import { ApiError } from '@/utils/ApiError.js'
import { refundPayment } from './refundPayment.js'

export const settlePayment = async (payment: IPayment, razorpayPaymentId: string): Promise<string> => {
    if (payment.status === 'paid' && payment.order) return payment.order.toString()
    if (payment.status === 'refunded') throw ApiError.conflict('This payment has been refunded')

    try {
        const { order } = await acceptBid(payment.bid.toString(), payment.client.toString(), {
            id: payment._id,
            razorpayPaymentId,
        })
        return order._id.toString()
    } catch (error) {
        if (!(error instanceof ApiError) || error.statusCode >= 500) throw error

        const current = await Payment.findById(payment._id)
        if (!current) throw error
        if (current.status === 'paid' && current.order) return current.order.toString()

        await refundPayment(current, razorpayPaymentId)
        throw ApiError.conflict(`${error.message}. Your money is being refunded`)
    }
}