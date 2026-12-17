import type { OrderStatus } from '@/types/order.types'

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
    accepted: 'Accepted',
    in_progress: 'In progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
}