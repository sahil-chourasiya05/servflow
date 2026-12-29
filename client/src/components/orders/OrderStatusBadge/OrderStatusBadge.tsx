import type { OrderStatus } from '@/types/order.types'
import { ORDER_STATUS_LABELS } from '@/constants/order'

const STATUS_STYLES: Record<OrderStatus, string> = {
    accepted: 'bg-blue-50 text-blue-700',
    in_progress: 'bg-amber-50 text-amber-700',
    completed: 'bg-green-50 text-green-700',
    cancelled: 'bg-gray-100 text-gray-500',
    awaiting_client_confirmation: 'bg-purple-50 text-purple-700',
    disputed: 'bg-red-50 text-red-700',
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
    return (
        <span className={`rounded px-2 py-1 text-xs ${STATUS_STYLES[status]}`}>
            {ORDER_STATUS_LABELS[status]}
        </span>
    )
}