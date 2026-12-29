import { Types } from 'mongoose'
import type { OrderStatus } from '@/constants/order.js'
import { Order } from '@/models/Order.js'

export type EarningStatus = 'pending' | 'eligible' | 'on_hold' | 'cancelled'

const getEarningStatus = (status: OrderStatus): EarningStatus => {
    if (status === 'completed') return 'eligible'
    if (status === 'disputed') return 'on_hold'
    if (status === 'cancelled') return 'cancelled'

    return 'pending'
}

export const getEarnings = async (providerId: string) => {
    const totals = await Order.aggregate<{ _id: OrderStatus; amount: number }>([
        {
            $match: {
                provider: new Types.ObjectId(providerId),
                paymentStatus: 'paid',
                status: { $ne: 'cancelled' },
            },
        },
        { $group: { _id: '$status', amount: { $sum: '$price' } } },
    ])

    const summary = { total: 0, pending: 0, eligible: 0, onHold: 0, paid: 0 }

    for (const { _id, amount } of totals) {
        const status = getEarningStatus(_id)

        if (status === 'eligible') summary.eligible += amount
        else if (status === 'on_hold') summary.onHold += amount
        else summary.pending += amount

        summary.total += amount
    }

    const orders = await Order.find({ provider: providerId, paymentStatus: { $in: ['paid', 'refunded'] } })
        .sort({ createdAt: -1 })
        .limit(50)
        .populate<{ request: { category: string } | null }>('request', 'category')
        .populate<{ client: { name: string } | null }>('client', 'name')
        .lean()

    const history = orders.map((order) => ({
        orderId: order._id,
        category: order.request?.category ?? 'other',
        clientName: order.client?.name ?? 'Client',
        amount: order.price,
        jobStatus: order.status,
        paymentStatus: order.paymentStatus,
        earningStatus: getEarningStatus(order.status),
        createdAt: order.createdAt,
    }))

    return { summary, history }
}