import { Order } from '@/models/Order.js'
import type { UserRole } from '@/types/index.js'
import { Review } from '@/models/Review.js'
import { getUnreadCounts } from '@/services/chat/getUnreadCounts.js'
import { getStartOtp } from './startOtp.js'
import { Payment } from '@/models/Payment.js'

export const getMyOrders = async (userId: string, role: UserRole) => {
    const isClient = role === 'client'

    const orders = await Order.find(isClient ? { client: userId } : { provider: userId })
        .sort({ createdAt: -1 })
        .limit(50)
        .populate('request', 'category description photoUrl address location')
        .populate(
            isClient
                ? { path: 'provider', select: 'name phone role category address' }
                : { path: 'client', select: 'name phone' }
        )
        .lean()

    const reviews = await Review.find({ order: { $in: orders.map((order) => order._id) } })
        .select('order rating comment')
        .lean()

    const reviewByOrder = new Map(
        reviews.map((review) => [
            review.order.toString(),
            { rating: review.rating, comment: review.comment },
        ])
    )

    const payments = isClient
        ? await Payment.find({ order: { $in: orders.map((order) => order._id) } })
            .select('order totalAmount')
            .lean()
        : []
    const paidByOrder = new Map(payments.map((payment) => [String(payment.order), payment.totalAmount]))

    const unreadCounts = await getUnreadCounts(userId, role)

    return orders.map((order) => ({
        ...order,
        review: reviewByOrder.get(order._id.toString()) ?? null,
        unreadCount: unreadCounts.get(order._id.toString()) ?? 0,
        startOtp: isClient && order.status === 'accepted' ? getStartOtp(order._id.toString()) : null,
        totalPaid: paidByOrder.get(order._id.toString()) ?? null,
    }))
}