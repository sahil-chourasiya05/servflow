import { razorpay } from '@/config/razorpay.js'
import { Payment } from '@/models/Payment.js'
import type { IPayment } from '@/types/index.js'
import { ApiError } from '@/utils/ApiError.js'

export const refundPayment = async (payment: IPayment, razorpayPaymentId: string): Promise<boolean> => {
    const claimed = await Payment.findOneAndUpdate(
        { _id: payment._id, status: payment.status },
        { status: 'refunded', razorpayPaymentId, refundedAt: new Date() }
    )
    if (!claimed) return false

    try {
        const refund = await razorpay.payments.refund(razorpayPaymentId, { amount: payment.totalAmount * 100 })
        await Payment.updateOne({ _id: payment._id }, { refundId: refund.id })
    } catch (error) {
        console.error('Refund failed:', error)
        await Payment.updateOne({ _id: payment._id }, { status: payment.status, $unset: { refundedAt: 1 } })
        throw new ApiError(502, 'Could not start the refund. Please try again.')
    }

    return true
}