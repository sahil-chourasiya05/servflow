import type { ServiceCategory } from '@/constants/categories'
import type { GeoPoint } from '@/types/auth.types'
import type { OrderReview } from '@/types/review.types'
import type { PaymentStatus } from '@/types/payment.types'

export type OrderStatus =
    | 'accepted'
    | 'in_progress'
    | 'awaiting_client_confirmation'
    | 'disputed'
    | 'completed'
    | 'cancelled'

export type OrderAction = 'start' | 'complete' | 'confirm' | 'dispute' | 'cancel'

export interface OrderParty {
    _id: string
    name: string
    phone: string
}

export interface Order {
    _id: string
    request: {
        _id: string
        category: ServiceCategory
        description: string
        address?: string
        location: GeoPoint
        photoUrl?: string
    }
    client: OrderParty | string
    provider: OrderParty | string
    price: number
    scheduledAt: string
    status: OrderStatus
    startedAt?: string
    completedAt?: string
    cancelledAt?: string
    createdAt: string
    updatedAt: string
    review: OrderReview | null
    unreadCount: number
    startOtp: string | null
    paymentStatus?: PaymentStatus
    totalPaid: number | null
    disputeReason?: string
    reviewFlaggedAt?: string
}