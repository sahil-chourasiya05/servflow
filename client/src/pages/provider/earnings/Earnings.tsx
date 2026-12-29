import { useCallback, useEffect, useState } from 'react'
import { Button } from '@/components/ui'
import { getCategoryLabel } from '@/constants/categories'
import { ORDER_STATUS_LABELS } from '@/constants/order'
import { useSocket } from '@/hooks'
import { getMyEarnings } from '@/services/earningService'
import { SOCKET_EVENTS } from '@/socket/events'
import type { EarningStatus, Earnings as EarningsData } from '@/types/earning.types'

const STATUS: Record<EarningStatus, { label: string; style: string }> = {
    pending: { label: 'Pending', style: 'bg-amber-50 text-amber-700' },
    eligible: { label: 'Ready for settlement', style: 'bg-green-50 text-green-700' },
    on_hold: { label: 'On hold', style: 'bg-red-50 text-red-700' },
    cancelled: { label: 'Cancelled', style: 'bg-gray-100 text-gray-500' },
}

export function Earnings() {
    const { socket } = useSocket()
    const [data, setData] = useState<EarningsData | null>(null)
    const [error, setError] = useState('')

    const load = useCallback(() => {
        getMyEarnings()
            .then((earnings) => {
                setData(earnings)
                setError('')
            })
            .catch((err) => setError(err instanceof Error ? err.message : 'Could not load earnings'))
    }, [])

    useEffect(() => {
        load()
        socket.on(SOCKET_EVENTS.ORDER_UPDATED, load)
        socket.on(SOCKET_EVENTS.BID_ACCEPTED, load)

        return () => {
            socket.off(SOCKET_EVENTS.ORDER_UPDATED, load)
            socket.off(SOCKET_EVENTS.BID_ACCEPTED, load)
        }
    }, [socket, load])

    if (error) {
        return (
            <div className='mx-auto flex max-w-xl flex-col items-start gap-2 rounded bg-red-50 px-3 py-2'>
                <p role='alert' className='text-sm text-red-700'>{error}</p>
                <Button type='button' onClick={load}>Try again</Button>
            </div>
        )
    }

    if (!data) return <p className='text-center text-sm text-gray-500'>Loading...</p>

    const cards = [
        { label: 'Total earnings', amount: data.summary.total },
        { label: 'Pending', amount: data.summary.pending },
        { label: 'Ready for settlement', amount: data.summary.eligible },
        { label: 'On hold', amount: data.summary.onHold },
        { label: 'Paid out', amount: data.summary.paid },
    ]

    return (
        <div className='mx-auto flex max-w-xl flex-col gap-4'>
            <h2 className='text-lg font-semibold'>Earnings</h2>

            <div className='grid grid-cols-2 gap-3'>
                {cards.map(({ label, amount }, index) => (
                    <div key={label} className={`rounded bg-white p-4 shadow ${index === 0 ? 'col-span-2' : ''}`}>
                        <p className='text-xs text-gray-500'>{label}</p>
                        <p className='text-xl font-semibold'>₹{amount}</p>
                    </div>
                ))}
            </div>

            <p className='text-xs text-gray-500'>Bank payouts are not enabled yet.</p>

            <h3 className='font-medium'>History</h3>

            {data.history.length === 0 ? (
                <p className='rounded bg-gray-50 px-3 py-2 text-sm text-gray-500'>
                    No earnings yet. Paid jobs appear here.
                </p>
            ) : (
                data.history.map((item) => (
                    <div key={item.orderId} className='flex items-start justify-between gap-3 rounded bg-white p-4 shadow'>
                        <div>
                            <p className='font-medium'>{getCategoryLabel(item.category)}</p>
                            <p className='text-xs text-gray-500'>
                                {item.clientName} · {new Date(item.createdAt).toLocaleDateString()}
                            </p>
                            <p className='mt-1 text-xs text-gray-500'>
                                Job: {ORDER_STATUS_LABELS[item.jobStatus]} · Payment:{' '}
                                {item.paymentStatus === 'refunded' ? 'Refunded' : 'Paid by client'}
                            </p>
                        </div>
                        <div className='text-right'>
                            <p className={`font-semibold ${item.earningStatus === 'cancelled' ? 'text-gray-400 line-through' : ''}`}>
                                ₹{item.amount}
                            </p>
                            <span className={`rounded px-2 py-1 text-xs ${STATUS[item.earningStatus].style}`}>
                                {STATUS[item.earningStatus].label}
                            </span>
                        </div>
                    </div>
                ))
            )}
        </div>
    )
}