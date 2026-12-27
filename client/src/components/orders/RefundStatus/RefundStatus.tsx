import { useState } from 'react'
import { Button } from '@/components/ui'
import { refundOrderPayment } from '@/services/paymentService'
import type { UserRole } from '@/types/auth.types'
import type { Order } from '@/types/order.types'

interface RefundStatusProps {
    order: Order
    role: UserRole
    onUpdated: () => void
}

export function RefundStatus({ order, role, onUpdated }: RefundStatusProps) {
    const [isRetrying, setIsRetrying] = useState(false)
    const [error, setError] = useState('')

    const isRefunded = order.paymentStatus === 'refunded'

    const handleRetry = async () => {
        setError('')
        setIsRetrying(true)

        try {
            await refundOrderPayment(order._id)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not start the refund')
        } finally {
            setIsRetrying(false)
            onUpdated()
        }
    }

    if (role === 'provider') {
        return (
            <p className='mt-3 text-sm text-gray-500'>
                {isRefunded ? "The client's payment has been refunded." : "The client's refund is pending."}
            </p>
        )
    }

    return (
        <div className='mt-3 rounded bg-gray-50 px-3 py-2 text-sm'>
            <p>
                {isRefunded
                    ? `₹${order.totalPaid} refunded, including the platform fee. It may take a few working days.`
                    : `Your refund of ₹${order.totalPaid} is pending.`}
            </p>

            {error && <p role='alert' className='mt-1 text-red-700'>{error}</p>}

            {!isRefunded && (
                <Button type='button' className='mt-2' isLoading={isRetrying} onClick={handleRetry}>
                    Retry refund
                </Button>
            )}
        </div>
    )
}