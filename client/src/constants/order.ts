import type { OrderStatus } from '@/types/order.types'

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
    accepted: 'Accepted',
    in_progress: 'In progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
    awaiting_client_confirmation: 'Awaiting confirmation',
    disputed: 'Disputed',
}

export const START_OTP_LENGTH = 6
export const MIN_DISPUTE_REASON_LENGTH = 10
export const MAX_DISPUTE_REASON_LENGTH = 500