import { getCategoryLabel } from '@/constants/categories'
import type { UserRole } from '@/types/auth.types'
import type { Order } from '@/types/order.types'
import { formatVisit } from '@/utils/schedule'
import { OrderStatusBadge } from '../OrderStatusBadge/OrderStatusBadge'

interface OrderSummaryCardProps {
    order: Order
    role: UserRole
    onOpen: () => void
}

export function OrderSummaryCard({ order, role, onOpen }: OrderSummaryCardProps) {
    const other = role === 'client' ? order.provider : order.client
    const name = typeof other === 'string' ? '' : other.name
    const needsAction = role === 'client' && order.status === 'awaiting_client_confirmation'

    return (
        <button type='button' onClick={onOpen} className='card flex cursor-pointer flex-col gap-3 text-left transition hover:border-primary'>
            <span className='flex w-full items-start justify-between gap-3'>
                <span className='font-semibold'>{getCategoryLabel(order.request.category)}</span>
                <OrderStatusBadge status={order.status} />
            </span>
            <span className='text-sm text-muted'>{name} · {formatVisit(order.scheduledAt)}</span>
            <span className='flex w-full items-center justify-between gap-3'>
                <span className='text-lg font-bold'>₹{order.totalPaid ?? order.price}</span>
                <span className='flex items-center gap-2 text-xs font-semibold'>
                    {needsAction && <span className='text-amber-600'>Confirm job</span>}
                    {order.unreadCount > 0 && <span className='rounded-full bg-red-600 px-2 py-0.5 text-white'>{order.unreadCount} new</span>}
                    <span className='text-primary'>View details →</span>
                </span>
            </span>
        </button>
    )
}