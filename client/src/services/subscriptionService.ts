import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'
import type { CheckoutDetails, CheckoutResult } from '@/types/payment.types'

export type PlanId = 'six_months' | 'yearly'

export interface SubscriptionInfo {
    isActive: boolean
    expiresAt: string | null
    plans: { id: PlanId; label: string; price: number }[]
    activePlans: PlanId[]
}

type SubscriptionStart =
    | Pick<CheckoutDetails, 'keyId' | 'razorpayOrderId' | 'amount'>
    | { activated: true }

export const getSubscription = async (): Promise<SubscriptionInfo> => {
    const res = await api.get<ApiResponse<SubscriptionInfo>>('/subscriptions')
    return res.data.data
}

export const createSubscriptionOrder = async (plan: PlanId): Promise<SubscriptionStart> => {
    const res = await api.post<ApiResponse<SubscriptionStart>>('/subscriptions/order', { plan })
    return res.data.data
}

export const verifySubscription = async (input: CheckoutResult): Promise<void> => {
    await api.post('/subscriptions/verify', input)
}