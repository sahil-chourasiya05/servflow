import type { OrderStatus } from '@/types/order.types'

const STATUS_STYLES: Record<OrderStatus, string> = {
    accepted: 'bg-blue-50 text-blue-700',
    in_progress: 'bg-amber-50 text-amber-700',
    completed: 'bg-green-50 text-green-700',
    cancelled: 'bg-gray-100 text-gray-500',
}

const STATUS_LABELS: Record<OrderStatus, string> = {
    accepted: 'Accepted',
    in_progress: 'In progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
    return (
        <span className={`rounded px-2 py-1 text-xs ${STATUS_STYLES[status]}`}>
            {STATUS_LABELS[status]}
        </span>
    )
}