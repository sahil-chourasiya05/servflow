import { Types } from 'mongoose'
import { Order } from '@/models/Order.js'
import { emitOrderUpdated } from '@/socket/orderSocket.js'
import { ApiError } from '@/utils/ApiError.js'
import type { OrderStatus } from '@/constants/order.js'
import { assertStartOtp } from './startOtp.js'
import { refundOrder } from '@/services/payment/refundOrder.js'

export type OrderAction = 'start' | 'complete' | 'cancel'

const TRANSITIONS: Record<
    OrderAction,
    {
        from: OrderStatus
        to: OrderStatus
        providerOnly: boolean
        timestamp: 'startedAt' | 'completedAt' | 'cancelledAt'
    }
> = {
    start: { from: 'accepted', to: 'in_progress', providerOnly: true, timestamp: 'startedAt' },
    complete: { from: 'in_progress', to: 'completed', providerOnly: true, timestamp: 'completedAt' },
    cancel: { from: 'accepted', to: 'cancelled', providerOnly: false, timestamp: 'cancelledAt' },
}

interface UpdateOrderStatusInput {
    orderId: string
    userId: string
    action: OrderAction
    otp?: unknown
}

export const updateOrderStatus = async ({ orderId, userId, action, otp }: UpdateOrderStatusInput) => {
    if (!Types.ObjectId.isValid(orderId)) {
        throw ApiError.badRequest('Invalid order id')
    }

    if (action === 'start') {
        await assertStartOtp(orderId, userId, otp)
    }

    const { from, to, providerOnly, timestamp } = TRANSITIONS[action]

    const party = providerOnly
        ? { provider: userId }
        : { $or: [{ client: userId }, { provider: userId }] }

    const order = await Order.findOneAndUpdate(
        { _id: orderId, status: from, ...party },
        { status: to, [timestamp]: new Date() },
        { new: true }
    )

    if (!order) {
        const existing = await Order.findOne({ _id: orderId, ...party }).select('status')
        if (!existing) throw ApiError.notFound('Order not found')

        throw ApiError.badRequest(
            `Cannot ${action} an order that is ${existing.status.replace('_', ' ')}`
        )
    }

    if (action === 'cancel') {
        try {
            if (await refundOrder(order._id.toString())) order.paymentStatus = 'refunded'
        } catch (error) {
            console.error('Order cancelled but refund is pending:', error)
        }
    }

    const otherPartyId = order.client.toString() === userId ? order.provider : order.client
    emitOrderUpdated(otherPartyId.toString(), {
        orderId: order._id.toString(),
        requestId: order.request.toString(),
        status: order.status,
    })

    return order
}