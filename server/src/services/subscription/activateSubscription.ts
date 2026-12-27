import mongoose, { Types } from 'mongoose'
import { SUBSCRIPTION_PLANS } from '@/constants/subscription.js'
import { Client } from '@/models/Client.js'
import { Subscription } from '@/models/Subscription.js'
import { ApiError } from '@/utils/ApiError.js'

const addMonths = (date: Date, months: number): Date => {
    const result = new Date(date)
    result.setMonth(result.getMonth() + months)
    if (result.getDate() !== date.getDate()) result.setDate(0)

    return result
}

export const activateSubscription = async (id: Types.ObjectId, razorpayPaymentId: string): Promise<void> => {
    const session = await mongoose.startSession()

    try {
        await session.withTransaction(async () => {
            const record = await Subscription.findOneAndUpdate(
                { _id: id, status: 'pending' },
                { status: 'paid', razorpayPaymentId },
                { new: true, session }
            )
            if (!record) return

            const client = await Client.findById(record.client).select('subscriptionExpiresAt').session(session)
            if (!client) throw ApiError.notFound('Client not found')

            const now = new Date()
            const current = client.subscriptionExpiresAt
            const startsAt = current && current > now ? current : now
            const expiresAt = addMonths(startsAt, SUBSCRIPTION_PLANS[record.plan].months)

            await Client.updateOne({ _id: client._id }, { subscriptionExpiresAt: expiresAt }, { session })
            await Subscription.updateOne({ _id: record._id }, { startsAt, expiresAt }, { session })
        })
    } finally {
        await session.endSession()
    }
}