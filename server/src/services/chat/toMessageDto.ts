import type { IMessage } from '@/types/index.js'

export interface MessageDto {
    id: string
    orderId: string
    senderId: string
    text: string
    createdAt: Date
}

export const toMessageDto = (message: IMessage): MessageDto => ({
    id: message._id.toString(),
    orderId: message.order.toString(),
    senderId: message.sender.toString(),
    text: message.text,
    createdAt: message.createdAt,
})