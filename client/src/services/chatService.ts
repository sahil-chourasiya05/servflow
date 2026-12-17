import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'
import type { ChatMessage } from '@/types/chat.types'

export const getOrderMessages = async (orderId: string): Promise<ChatMessage[]> => {
    const res = await api.get<ApiResponse<ChatMessage[]>>(`/orders/${orderId}/messages`)
    return res.data.data
}

export const sendOrderMessage = async (orderId: string, text: string): Promise<ChatMessage> => {
    const res = await api.post<ApiResponse<ChatMessage>>(`/orders/${orderId}/messages`, { text })
    return res.data.data
}

export const markOrderRead = async (orderId: string): Promise<void> => {
    await api.post(`/orders/${orderId}/messages/read`)
}

export const getUnreadCount = async (): Promise<number> => {
    const res = await api.get<ApiResponse<{ count: number }>>('/orders/unread-count')
    return res.data.data.count
}