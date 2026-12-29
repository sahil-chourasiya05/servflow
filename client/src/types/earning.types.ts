import type { ServiceCategory } from '@/constants/categories'
import type { OrderStatus } from '@/types/order.types'
import type { PaymentStatus } from '@/types/payment.types'

export type EarningStatus = 'pending' | 'eligible' | 'on_hold' | 'cancelled'

export interface Earning {
    orderId: string
    category: ServiceCategory
    clientName: string
    amount: number
    jobStatus: OrderStatus
    paymentStatus: PaymentStatus
    earningStatus: EarningStatus
    createdAt: string
}

export interface Earnings {
    summary: { total: number; pending: number; eligible: number; onHold: number; paid: number }
    history: Earning[]
}