import { Order } from '@/models/Order.js'
import type { UserRole } from '@/types/index.js'

export const getMyOrders = async (userId: string, role: UserRole) => {
    const isClient = role === 'client'

    const query = Order.find(isClient ? { client: userId } : { provider: userId })
        .sort({ createdAt: -1 })
        .limit(50)
        .populate('request', 'category description location')

    return isClient
        ? query.populate('provider', 'name phone role category')
        : query.populate('client', 'name phone')
}