import { Schema, model } from 'mongoose'
import { PAYMENT_STATUSES } from '@/constants/payment.js'
import type { IPayment } from '@/types/index.js'

const ref = (name: string) => ({ type: Schema.Types.ObjectId, ref: name, required: true })

const paymentSchema = new Schema<IPayment>(
    {
        bid: ref('Bid'),
        request: ref('ServiceRequest'),
        client: ref('User'),
        provider: ref('User'),
        order: {
            type: Schema.Types.ObjectId,
            ref: 'Order'
        },
        serviceAmount: {
            type: Number,
            required: true
        },
        platformFee: {
            type: Number,
            required: true
        },
        totalAmount: {
            type: Number,
            required: true
        },
        subscriptionApplied: {
            type: Boolean,
            required: true
        },
        scheduledAt: {
            type: Date,
            required: true
        },
        holdUntil: {
            type: Date,
            required: true
        },
        razorpayOrderId: {
            type: String,
            required: true,
            unique: true
        },
        razorpayPaymentId: {
            type: String
        },
        status: {
            type: String,
            enum: PAYMENT_STATUSES,
            default: 'pending'
        },
        refundId: {
            type: String
        },
        refundedAt: {
            type: Date
        },
    },
    { timestamps: true }
)

paymentSchema.index({ bid: 1, client: 1, createdAt: -1 })
paymentSchema.index({ provider: 1, status: 1, holdUntil: 1 })
paymentSchema.index({ order: 1 })

export const Payment = model<IPayment>('Payment', paymentSchema)