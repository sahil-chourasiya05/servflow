import { Schema, model } from 'mongoose'
import { IOrder } from '@/types/index.js'
import { ORDER_STATUSES } from '@/constants/order.js'
import { PAYMENT_STATUSES } from '@/constants/payment.js'

const orderSchema = new Schema<IOrder>(
    {
        request: {
            type: Schema.Types.ObjectId,
            ref: 'ServiceRequest',
            required: true
        },
        client: {
            type: Schema.Types.ObjectId,
            ref: 'User', required: true
        },
        provider: {
            type: Schema.Types.ObjectId,
            ref: 'User', required: true
        },
        bid: {
            type: Schema.Types.ObjectId, ref: 'Bid',
            required: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        scheduledAt: {
            type: Date,
            required: [true, 'Visit time is required'],
        },
        status: {
            type: String,
            enum: ORDER_STATUSES,
            default: 'accepted'
        },
        paymentStatus: {
            type: String,
            enum: PAYMENT_STATUSES,
            default: 'pending'
        },
        clientLastReadAt: { type: Date },
        providerLastReadAt: { type: Date },
        startedAt: { type: Date },
        completedAt: { type: Date },
        completionRequestedAt: { type: Date },
        reminderSentAt: { type: Date },
        reviewFlaggedAt: { type: Date },
        disputedAt: { type: Date },
        disputeReason: { type: String, maxlength: 500 },
        cancelledAt: { type: Date },
    },
    { timestamps: true }
)

orderSchema.index({ request: 1 }, { unique: true })
orderSchema.index({ client: 1, createdAt: -1 })
orderSchema.index({ provider: 1, createdAt: -1 })
orderSchema.index({ provider: 1, status: 1, scheduledAt: 1 })
orderSchema.index({ status: 1, completionRequestedAt: 1 })

export const Order = model<IOrder>('Order', orderSchema)