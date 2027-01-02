import { useState } from 'react'
import { Button } from '@/components/ui'
import { useOrders } from '@/hooks'
import { updateOrderStatus } from '@/services/orderService'
import type { UserRole } from '@/types/auth.types'
import type { OrderAction } from '@/types/order.types'
import { OrderCard } from '../OrderCard/OrderCard'
import { OrderSummaryCard } from '../OrderSummaryCard/OrderSummaryCard'
import { OrderDialog } from '../OrderDialog/OrderDialog'
import { ChatBox } from '../ChatBox/ChatBox'
import { PageHeader } from '@/components/common/PageHeader/PageHeader'

export function OrderList({ role }: { role: UserRole }) {
    const { orders, isLoading, error, reload } = useOrders()
    const [pending, setPending] = useState<{ orderId: string; action: OrderAction } | null>(null)
    const [actionError, setActionError] = useState('')

    const [tab, setTab] = useState<'active' | 'completed' | 'cancelled'>('active')
    const [openId, setOpenId] = useState<string | null>(null)

    const selected = orders.find((order) => order._id === openId)
    const visible = orders.filter((order) =>
        tab === 'active' ? order.status !== 'completed' && order.status !== 'cancelled' : order.status === tab
    )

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
        <div className='flex flex-col gap-6'>
            <PageHeader title={role === 'client' ? 'My orders' : 'My jobs'}>Open an order to see details and chat.</PageHeader>

            <div className='flex flex-wrap gap-2'>
                {(['active', 'completed', 'cancelled'] as const).map((item) => (
                    <button key={item} type='button' onClick={() => setTab(item)} aria-pressed={tab === item}
                        className={`option rounded-full px-4 py-2 capitalize ${tab === item ? 'option-active' : ''}`}>
                        {item}
                    </button>
                ))}
            </div>

            {isLoading ? (
                <p className='text-sm text-muted'>Loading...</p>
            ) : error ? (
                <div className='alert-error flex flex-col items-start gap-2'>
                    <p role='alert'>{error}</p>
                    <Button type='button' onClick={reload}>Try again</Button>
                </div>
            ) : visible.length === 0 ? (
                <p className='empty'>No {tab} {role === 'client' ? 'orders' : 'jobs'}.</p>
            ) : (
                <div className='grid gap-4 md:grid-cols-2'>
                    {visible.map((order) => (
                        <OrderSummaryCard key={order._id} order={order} role={role}
                            onOpen={() => { setActionError(''); setOpenId(order._id) }} />
                    ))}
                </div>
            )}

            {selected && (
                <OrderDialog key={selected._id} onClose={() => setOpenId(null)}>
                    {actionError && <p role='alert' className='alert-error mb-4'>{actionError}</p>}
                    <div className='grid items-start gap-6 lg:grid-cols-2'>
                        <OrderCard
                            order={selected}
                            role={role}
                            pendingAction={pending?.orderId === selected._id ? pending.action : null}
                            onAction={handleAction}
                            onUpdated={reload}
                        />
                        <div>
                            <h3 className='font-semibold'>Chat</h3>
                            <ChatBox orderId={selected._id} canSend={selected.status !== 'completed' && selected.status !== 'cancelled'} />
                        </div>
                    </div>
                </OrderDialog>
            )}
        </div>
    )
}