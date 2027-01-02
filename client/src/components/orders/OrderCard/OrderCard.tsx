import { Button } from '@/components/ui'
import { getCategoryLabel } from '@/constants/categories'
import type { UserRole } from '@/types/auth.types'
import type { Order, OrderAction, OrderStatus } from '@/types/order.types'
import { OrderStatusBadge } from '../OrderStatusBadge/OrderStatusBadge'
import { MAX_RATING } from '@/constants/review'
import { ReviewForm } from '../ReviewForm/ReviewForm'
import { useState } from 'react'
import { PhotoThumbnail } from '@/components/common'
import { StartOtpDisplay } from '../StartOtpDisplay/StartOtpDisplay'
import { StartOtpForm } from '../StartOtpForm/StartOtpForm'
import { formatVisit } from '@/utils/schedule'
import { RefundStatus } from '../RefundStatus/RefundStatus'
import { CompletionStatus } from '../CompletionStatus/CompletionStatus'
import { DisputeForm } from '../DisputeForm/DisputeForm'

interface ActionButton {
    action: OrderAction
    label: string
}

const ACTIONS: Record<OrderStatus, Record<UserRole, ActionButton[]>> = {
    accepted: {
        client: [{ action: 'cancel', label: 'Cancel order' }],
        provider: [
            { action: 'start', label: 'Start job' },
            { action: 'cancel', label: 'Cancel' },
        ],
    },
    in_progress: {
        client: [],
        provider: [{ action: 'complete', label: 'Mark completed' }],
    },
    awaiting_client_confirmation: {
        client: [
            { action: 'confirm', label: 'Confirm completion' },
            { action: 'dispute', label: 'Report issue' },
        ],
        provider: [],
    },
    disputed: {
        client: [{ action: 'confirm', label: 'Confirm completion' }],
        provider: [],
    },
    completed: { client: [], provider: [] },
    cancelled: { client: [], provider: [] },
}

interface OrderCardProps {
    order: Order
    role: UserRole
    pendingAction: OrderAction | null
    onAction: (orderId: string, action: OrderAction) => void
    onUpdated: () => void
}

export function OrderCard({ order, role, pendingAction, onAction, onUpdated }: OrderCardProps) {
    const other = role === 'client' ? order.provider : order.client
    const otherParty = typeof other === 'string' ? null : other
    const [isOtpOpen, setIsOtpOpen] = useState(false)
    const [isDisputeOpen, setIsDisputeOpen] = useState(false)

    const handleClick = (action: OrderAction) => {
        if (action === 'dispute') {
            setIsDisputeOpen(true)
            return
        }
        if (action === 'confirm' && !window.confirm('Confirm that the job is completed?')) return
        if (action === 'start') {
            setIsOtpOpen(true)
            return
        }
        if (action === 'cancel') {
            const refundNote =
                order.paymentStatus !== 'paid'
                    ? ''
                    : role === 'client'
                        ? ' Your full payment will be refunded.'
                        : ' The client will be refunded.'
            if (!window.confirm(`Cancel this order?${refundNote}`)) return
        }
        onAction(order._id, action)
    }

    return (
        <div className='flex flex-col'>
            <div className='flex items-start justify-between gap-3'>
                <div>
                    <p className='font-medium'>{getCategoryLabel(order.request.category)}</p>
                    <p className='text-xs text-muted'>
                        {new Date(order.createdAt).toLocaleString()}
                    </p>
                </div>
                <OrderStatusBadge status={order.status} />
            </div>

            <p className='mt-2 text-sm text-muted'>{order.request.description}</p>
            {order.request.address && <p className='mt-1 text-xs text-muted'>Service location: {order.request.address}</p>}
            {order.request.photoUrl && (
                <PhotoThumbnail src={order.request.photoUrl} alt='Problem photo' />
            )}

            {otherParty && (
                <p className='mt-3 text-sm'>
                    <span className='text-muted'>{role === 'client' ? 'Provider: ' : 'Client: '}</span>
                    {otherParty.name} ·{' '}
                    <a href={`tel:${otherParty.phone}`} className='text-primary underline'>
                        {otherParty.phone}
                    </a>
                </p>
            )}

            {role === 'client' && order.totalPaid !== null ? (
                <>
                    <p className='mt-2 text-sm text-muted'>visit: {formatVisit(order.scheduledAt)}</p>
                    <dl className='mt-2 space-y-1 rounded-xl bg-soft px-3 py-2 text-sm'>
                        <div className='flex justify-between'>
                            <dt>Service Fee</dt>
                            <dd>₹{order.price}</dd>
                        </div>
                        <div className='flex justify-between'>
                            <dt>Platform fee</dt>
                            <dd>+ ₹{order.totalPaid - order.price}</dd>
                        </div>
                        <div className='flex justify-between border-t border-line pt-1 text-base font-semibold'>
                            <dt>Total</dt>
                            <dd>₹{order.totalPaid}</dd>
                        </div>
                    </dl>
                </>
            ) : (
                <div className='mt-2 flex items-baseline gap-4'>
                    <span className='text-lg font-semibold'>₹{order.price}</span>
                    <span className='text-sm text-muted'>visit: {formatVisit(order.scheduledAt)}</span>
                </div>
            )}

            {role === 'client' && order.startOtp && <StartOtpDisplay code={order.startOtp} />}

            {order.status === 'cancelled' &&
                (order.paymentStatus === 'paid' || order.paymentStatus === 'refunded') && (
                    <RefundStatus order={order} role={role} onUpdated={onUpdated} />
                )
            }

            {(order.status === 'awaiting_client_confirmation' || order.status === 'disputed') && (
                <CompletionStatus order={order} role={role} />
            )}

            {role === 'client' && order.status === 'awaiting_client_confirmation' && isDisputeOpen && (
                <DisputeForm
                    orderId={order._id}
                    onSubmitted={onUpdated}
                    onClose={() => setIsDisputeOpen(false)}
                />
            )}

            {order.status === 'completed' && (
                <div className='mt-4 border-t pt-3'>
                    {order.review ? (
                        <div className='text-sm'>
                            <p className='text-amber-600'>
                                {'★'.repeat(order.review.rating)}
                                {'☆'.repeat(MAX_RATING - order.review.rating)}
                                <span className='ml-2 text-muted'>
                                    {role === 'client' ? 'Your rating' : 'Client rating'}
                                </span>
                            </p>
                            {order.review.comment && <p className='mt-1 text-muted'>{order.review.comment}</p>}
                        </div>
                    ) : role === 'client' ? (
                        <ReviewForm orderId={order._id} onSubmitted={onUpdated} />
                    ) : (
                        <p className='text-sm text-muted'>Waiting for the client to rate this job.</p>
                    )}
                </div>
            )}

            {role === 'provider' && order.status === 'accepted' && isOtpOpen && (
                <StartOtpForm
                    orderId={order._id}
                    onStarted={onUpdated}
                    onClose={() => setIsOtpOpen(false)}
                />
            )}

            {ACTIONS[order.status][role].length > 0 && (
                <div className='mt-4 flex gap-2'>
                    {ACTIONS[order.status][role].map(({ action, label }) =>
                        action === 'cancel' || action === 'dispute' ? (
                            <button
                                key={action}
                                type='button'
                                disabled={pendingAction !== null}
                                onClick={() => handleClick(action)}
                                className='btn-secondary'
                            >
                                {pendingAction === action ? 'Please wait...' : label}
                            </button>
                        ) : (
                            <Button
                                key={action}
                                type='button'
                                disabled={pendingAction !== null || (action === 'start' && isOtpOpen)}
                                isLoading={pendingAction === action}
                                onClick={() => handleClick(action)}
                            >
                                {label}
                            </Button>
                        )
                    )}
                </div>
            )}

        </div>
    )
}