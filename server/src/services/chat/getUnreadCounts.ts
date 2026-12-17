import { Message } from '@/models/Message.js'
import { Order } from '@/models/Order.js'
import type { UserRole } from '@/types/index.js'

export const getUnreadCounts = async (userId: string, role: UserRole): Promise<Map<string, number>> => {
    const isClient = role === 'client'

    const orders = await Order.find(isClient ? { client: userId } : { provider: userId })
        .sort({ createdAt: -1 })
        .limit(50)
        .select('clientLastReadAt providerLastReadAt')
        .lean()

    const counts = await Promise.all(
        orders.map(async (order) => {
            const lastReadAt = isClient ? order.clientLastReadAt : order.providerLastReadAt

            const count = await Message.countDocuments({
                order: order._id,
                sender: { $ne: userId },
                ...(lastReadAt ? { createdAt: { $gt: lastReadAt } } : {}),
            })

            return [order._id.toString(), count] as const
        })
    )

    return new Map(counts)
}