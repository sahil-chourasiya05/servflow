import { Schema, model } from 'mongoose'
import { SUBSCRIPTION_PLAN_IDS } from '@/constants/subscription.js'
import type { ISubscription } from '@/types/index.js'

const subscriptionSchema = new Schema<ISubscription>(
    {
        client: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        plan: {
            type: String,
            enum: SUBSCRIPTION_PLAN_IDS,
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        razorpayOrderId: {
            type: String,
            required: true,
            unique: true,
        },
        razorpayPaymentId: {
            type: String,
        },
        status: {
            type: String,
            enum: ['pending', 'paid'],
            default: 'pending',
        },
        startsAt: {
            type: Date,
        },
        expiresAt: {
            type: Date,
        },
    },
    { timestamps: true }
)

subscriptionSchema.index({ client: 1, status: 1, createdAt: -1 })

export const Subscription = model<ISubscription>('Subscription', subscriptionSchema)