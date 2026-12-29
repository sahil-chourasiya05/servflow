import { Types } from 'mongoose'
import { Order } from '@/models/Order.js'
import { emitOrderUpdated } from '@/socket/orderSocket.js'
import { ApiError } from '@/utils/ApiError.js'
import { MAX_DISPUTE_REASON_LENGTH, MIN_DISPUTE_REASON_LENGTH, type OrderStatus } from '@/constants/order.js'
import { refundOrder } from '@/services/payment/refundOrder.js'
import { assertStartOtp } from './startOtp.js'

export type OrderAction = 'start' | 'complete' | 'confirm' | 'dispute' | 'cancel'

interface Transition {
    from: OrderStatus[]
    to: OrderStatus
    party: 'client' | 'provider' | 'any'
    timestamp: 'startedAt' | 'completionRequestedAt' | 'completedAt' | 'disputedAt' | 'cancelledAt'
    requiresPayment?: boolean
}

const TRANSITIONS: Record<OrderAction, Transition> = {
    start: { from: ['accepted'], to: 'in_progress', party: 'provider', timestamp: 'startedAt' },
    complete: {
        from: ['in_progress'],
        to: 'awaiting_client_confirmation',
        party: 'provider',
        timestamp: 'completionRequestedAt',
        requiresPayment: true,
    },
    confirm: {
        from: ['awaiting_client_confirmation', 'disputed'],
        to: 'completed',
        party: 'client',
        timestamp: 'completedAt',
        requiresPayment: true,
    },
    dispute: { from: ['awaiting_client_confirmation'], to: 'disputed', party: 'client', timestamp: 'disputedAt' },
    cancel: { from: ['accepted'], to: 'cancelled', party: 'any', timestamp: 'cancelledAt' },
}

const getDisputeReason = (reason: unknown): string => {
    const text = typeof reason === 'string' ? reason.trim() : ''

    if (text.length < MIN_DISPUTE_REASON_LENGTH || text.length > MAX_DISPUTE_REASON_LENGTH) {
        throw ApiError.badRequest(
            `Describe the issue in ${MIN_DISPUTE_REASON_LENGTH} to ${MAX_DISPUTE_REASON_LENGTH} characters`
        )
    }

    return text
}

interface UpdateOrderStatusInput {
    orderId: string
    userId: string
    action: OrderAction
    otp?: unknown
    reason?: unknown
}

export const updateOrderStatus = async ({ orderId, userId, action, otp, reason }: UpdateOrderStatusInput) => {
    if (!Types.ObjectId.isValid(orderId)) {
        throw ApiError.badRequest('Invalid order id')
    }

    if (action === 'start') {
        await assertStartOtp(orderId, userId, otp)
    }

    const { from, to, party, timestamp, requiresPayment } = TRANSITIONS[action]

    const owner =
        party === 'any' ? { $or: [{ client: userId }, { provider: userId }] } : { [party]: userId }

    const order = await Order.findOneAndUpdate(
        {
            _id: orderId,
            status: { $in: from },
            ...owner,
            ...(requiresPayment && { paymentStatus: 'paid' }),
        },
        {
            status: to,
            [timestamp]: new Date(),
            ...(action === 'dispute' && { disputeReason: getDisputeReason(reason) }),
        },
        { new: true }
    )

    if (!order) {
        const existing = await Order.findOne({ _id: orderId, ...owner }).select('status')
        if (!existing) throw ApiError.notFound('Order not found')

        if (from.includes(existing.status)) {
            throw ApiError.badRequest('Payment is not completed for this order')
        }

        throw ApiError.badRequest(`Cannot ${action} an order that is ${existing.status.replaceAll('_', ' ')}`)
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