import { Types } from 'mongoose'
import { Message } from '@/models/Message.js'
import { Order } from '@/models/Order.js'
import { MESSAGE_HISTORY_LIMIT } from '@/constants/chat.js'
import { ApiError } from '@/utils/ApiError.js'
import { toMessageDto } from './toMessageDto.js'

export const getOrderMessages = async (orderId: string, userId: string) => {
    if (!Types.ObjectId.isValid(orderId)) {
        throw ApiError.badRequest('Invalid order id')
    }

    const order = await Order.exists({
        _id: orderId,
        $or: [{ client: userId }, { provider: userId }],
    })
    if (!order) throw ApiError.notFound('Order not found')

    const messages = await Message.find({ order: orderId })
        .sort({ createdAt: -1 })
        .limit(MESSAGE_HISTORY_LIMIT)

    return messages.reverse().map(toMessageDto)
}