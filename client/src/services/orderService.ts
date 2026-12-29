import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'
import type { Order, OrderAction } from '@/types/order.types'

export const getMyOrders = async (): Promise<Order[]> => {
    const res = await api.get<ApiResponse<Order[]>>('/orders')
    return res.data.data
}

export const updateOrderStatus = async (
    orderId: string,
    action: OrderAction,
    otp?: string
): Promise<void> => {
    await api.patch(`/orders/${orderId}/${action}`, otp ? { otp } : undefined)
}

export const disputeOrder = async (orderId: string, reason: string): Promise<void> => {
    await api.patch(`/orders/${orderId}/dispute`, { reason })
}