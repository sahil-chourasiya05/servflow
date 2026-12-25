import mongoose from 'mongoose'
import { razorpay } from '@/config/razorpay.js'
import { env } from '@/config/env.js'
import { PAYMENT_HOLD_MS } from '@/constants/payment.js'
import { ORDER_SLOT_MS } from '@/constants/schedule.js'
import { Payment } from '@/models/Payment.js'
import { Provider } from '@/models/Provider.js'
import { loadPayableBid } from '@/services/bid/acceptBid.js'
import { assertSlotFree } from '@/services/order/assertSlotFree.js'
import { ApiError } from '@/utils/ApiError.js'
import { getPlatformFee, isClientSubscribed } from './fees.js'
import { settlePayment } from './settlePayment.js'

export const initiatePayment = async (bidId: string, clientId: string) => {
    const { bid, request } = await loadPayableBid(bidId, clientId)

    const isSubscribed = await isClientSubscribed(clientId)
    const platformFee = getPlatformFee(bid.price, isSubscribed)
    const totalAmount = bid.price + platformFee

    const existing = await Payment.findOne({
        bid: bid._id,
        client: clientId,
        status: { $in: ['pending', 'failed'] },
    }).sort({ createdAt: -1 })

    if (existing) {
        const { items } = await razorpay.orders.fetchPayments(existing.razorpayOrderId)
        const captured = items.find((item) => item.status === 'captured')
        if (captured) return { paidOrderId: await settlePayment(existing, captured.id) }
    }

    const reusable = existing?.totalAmount === totalAmount ? existing : null
    const razorpayOrderId =
        reusable?.razorpayOrderId ??
        (await razorpay.orders.create({ amount: totalAmount * 100, currency: 'INR', receipt: bidId })).id

    const session = await mongoose.startSession()

    try {
        await session.withTransaction(async () => {
            const time = bid.scheduledAt.getTime()

            await Provider.updateOne({ _id: bid.provider }, { $inc: { bookingVersion: 1 } }, { session })
            await assertSlotFree(bid.provider, bid.scheduledAt, session)

            const held = await Payment.exists({
                provider: bid.provider,
                request: { $ne: request._id },
                status: 'pending',
                holdUntil: { $gt: new Date() },
                scheduledAt: { $gt: new Date(time - ORDER_SLOT_MS), $lt: new Date(time + ORDER_SLOT_MS) },
            }).session(session)
            if (held) throw ApiError.conflict('This slot is on hold. Please try again in a few minutes')

            await Payment.updateMany(
                { request: request._id, status: 'pending' },
                { status: 'failed' },
                { session }
            )

            const holdUntil = new Date(Date.now() + PAYMENT_HOLD_MS)

            if (reusable) {
                await Payment.updateOne({ _id: reusable._id }, { status: 'pending', holdUntil }, { session })
                return
            }

            await Payment.create(
                [{
                    bid: bid._id,
                    request: request._id,
                    client: clientId,
                    provider: bid.provider,
                    serviceAmount: bid.price,
                    platformFee,
                    totalAmount,
                    subscriptionApplied: isSubscribed,
                    scheduledAt: bid.scheduledAt,
                    holdUntil,
                    razorpayOrderId,
                }],
                { session }
            )
        })
    } finally {
        await session.endSession()
    }

    return {
        keyId: env.RAZORPAY.keyId,
        razorpayOrderId,
        amount: totalAmount * 100,
        serviceAmount: bid.price,
        platformFee,
        totalAmount,
    }
}