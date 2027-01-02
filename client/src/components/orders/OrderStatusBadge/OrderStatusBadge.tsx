import type { OrderStatus } from '@/types/order.types'
import { ORDER_STATUS_LABELS } from '@/constants/order'

const STATUS_STYLES: Record<OrderStatus, string> = {
    accepted: 'bg-primary/10 text-primary',
    in_progress: 'bg-amber-500/15 text-amber-600',
    completed: 'bg-green-500/15 text-green-600',
    cancelled: 'bg-soft text-muted',
    awaiting_client_confirmation: 'bg-purple-500/15 text-purple-500',
    disputed: 'bg-red-500/15 text-red-600',
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
    return (
        <span className={`badge ${STATUS_STYLES[status]}`}>
            {ORDER_STATUS_LABELS[status]}
        </span>
    )
}