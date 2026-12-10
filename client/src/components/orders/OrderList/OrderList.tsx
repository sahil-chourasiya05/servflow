import { useState } from 'react'
import { Button } from '@/components/ui'
import { useOrders } from '@/hooks'
import { updateOrderStatus } from '@/services/orderService'
import type { UserRole } from '@/types/auth.types'
import type { OrderAction } from '@/types/order.types'
import { OrderCard } from '../OrderCard/OrderCard'

export function OrderList({ role }: { role: UserRole }) {
    const { orders, isLoading, error, reload } = useOrders()
    const [pending, setPending] = useState<{ orderId: string; action: OrderAction } | null>(null)
    const [actionError, setActionError] = useState('')

    const handleAction = async (orderId: string, action: OrderAction) => {
        setActionError('')
        setPending({ orderId, action })

        try {
            await updateOrderStatus(orderId, action)
        } catch (err) {
            setActionError(err instanceof Error ? err.message : 'Could not update the order')
        } finally {
            setPending(null)
            reload()
        }
    }

    return (
        <div className='mx-auto flex max-w-xl flex-col gap-4'>
            <h2 className='text-lg font-semibold'>{role === 'client' ? 'My orders' : 'My jobs'}</h2>

            {actionError && (
                <p role='alert' className='rounded bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {actionError}
                </p>
            )}

            {isLoading ? (
                <p className='text-sm text-gray-500'>Loading...</p>
            ) : error ? (
                <div className='flex flex-col items-start gap-2 rounded bg-red-50 px-3 py-2'>
                    <p role='alert' className='text-sm text-red-700'>
                        {error}
                    </p>
                    <Button type='button' onClick={reload}>
                        Try again
                    </Button>
                </div>
            ) : orders.length === 0 ? (
                <p className='rounded bg-gray-50 px-3 py-2 text-sm text-gray-500'>
                    {role === 'client'
                        ? 'No orders yet. Accept a bid on one of your requests to create one.'
                        : 'No jobs yet. Jobs appear here when a client accepts your bid.'}
                </p>
            ) : (
                orders.map((order) => (
                    <OrderCard
                        key={order._id}
                        order={order}
                        role={role}
                        pendingAction={pending?.orderId === order._id ? pending.action : null}
                        onAction={handleAction}
                        onReviewed={reload}
                    />
                ))
            )}
        </div>
    )
}