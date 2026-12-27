import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'
import type { CheckoutResult, PaymentStart } from '@/types/payment.types'

export const createPayment = async (bidId: string): Promise<PaymentStart> => {
    const res = await api.post<ApiResponse<PaymentStart>>('/payments/order', { bidId })
    return res.data.data
}

export const verifyPayment = async (input: CheckoutResult): Promise<{ orderId: string }> => {
    const res = await api.post<ApiResponse<{ orderId: string }>>('/payments/verify', input)
    return res.data.data
}

export const releasePayment = async (razorpayOrderId: string): Promise<void> => {
    await api.post('/payments/release', { razorpayOrderId })
}

export const refundOrderPayment = async (orderId: string): Promise<void> => {
    await api.post('/payments/refund', { orderId })
}