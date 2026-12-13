import { Order } from '@/models/Order.js'
import type { UserRole } from '@/types/index.js'
import { Review } from '@/models/Review.js'

export const getMyOrders = async (userId: string, role: UserRole) => {
    const isClient = role === 'client'

    const orders = await Order.find(isClient ? { client: userId } : { provider: userId })
        .sort({ createdAt: -1 })
        .limit(50)
        .populate('request', 'category description photoUrl location')
        .populate(
            isClient
                ? { path: 'provider', select: 'name phone role category' }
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

    return orders.map((order) => ({
        ...order,
        review: reviewByOrder.get(order._id.toString()) ?? null,
    }))
}