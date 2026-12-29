import { Types } from 'mongoose'
import { Message } from '@/models/Message.js'
import { Order } from '@/models/Order.js'
import { MAX_MESSAGE_LENGTH } from '@/constants/chat.js'
import { ApiError } from '@/utils/ApiError.js'
import { toMessageDto } from './toMessageDto.js'
import { emitNewMessage } from '@/socket/chatSocket.js'
import { CHAT_OPEN_STATUSES } from '@/constants/order.js'

interface SendMessageInput {
    orderId: string
    userId: string
    text: unknown
}

export const sendMessage = async ({ orderId, userId, text }: SendMessageInput) => {
    if (!Types.ObjectId.isValid(orderId)) {
        throw ApiError.badRequest('Invalid order id')
    }

    if (typeof text !== 'string' || text.trim().length === 0) {
        throw ApiError.badRequest('Message cannot be empty')
    }
    if (text.trim().length > MAX_MESSAGE_LENGTH) {
        throw ApiError.badRequest(`Message cannot exceed ${MAX_MESSAGE_LENGTH} characters`)
    }

    const order = await Order.findOne({
        _id: orderId,
        $or: [{ client: userId }, { provider: userId }],
    }).select('status client provider')
    if (!order) throw ApiError.notFound('Order not found')

    if (!CHAT_OPEN_STATUSES.includes(order.status)) {
        throw ApiError.badRequest('Chat is closed for this order')
    }

    const message = await Message.create({ order: order._id, sender: userId, text })

    const dto = toMessageDto(message)

    emitNewMessage(order.client.toString(), order.provider.toString(), dto)

    return dto
}