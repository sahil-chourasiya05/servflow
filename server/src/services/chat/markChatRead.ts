import { Types } from 'mongoose'
import { Order } from '@/models/Order.js'
import { ApiError } from '@/utils/ApiError.js'

export const markChatRead = async (orderId: string, userId: string): Promise<void> => {
    if (!Types.ObjectId.isValid(orderId)) {
        throw ApiError.badRequest('Invalid order id')
    }

    const now = new Date()

    const asClient = await Order.updateOne({ _id: orderId, client: userId }, { clientLastReadAt: now })
    if (asClient.matchedCount > 0) return

    const asProvider = await Order.updateOne({ _id: orderId, provider: userId }, { providerLastReadAt: now })
    if (asProvider.matchedCount === 0) throw ApiError.notFound('Order not found')
}