import { Schema, model } from 'mongoose'
import { IOrder } from '@/types/index.js'
import { ORDER_STATUSES } from '@/constants/order.js'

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
        clientLastReadAt: { type: Date },
        providerLastReadAt: { type: Date },
        startedAt: { type: Date },
        completedAt: { type: Date },
        cancelledAt: { type: Date },
    },
    { timestamps: true }
)

orderSchema.index({ request: 1 }, { unique: true })
orderSchema.index({ client: 1, createdAt: -1 })
orderSchema.index({ provider: 1, createdAt: -1 })
orderSchema.index({ provider: 1, status: 1, scheduledAt: 1 })

export const Order = model<IOrder>('Order', orderSchema)