import type { UserRole } from '@/types/auth.types'
import type { Order } from '@/types/order.types'

export function CompletionStatus({ order, role }: { order: Order; role: UserRole }) {
    const isDisputed = order.status === 'disputed'

    let message: string
    if (role === 'provider') {
        message = isDisputed
            ? 'The client reported an issue. Your payment is on hold until the client confirms.'
            : 'Waiting for client confirmation. Your payment will be released after the client confirms the job completion.'
    } else {
        message = isDisputed
            ? 'You reported an issue. The payment is on hold until you confirm the job.'
            : 'The provider says the job is done. Confirm it only if you are satisfied.'
    }

    return (
        <div className='mt-3 rounded bg-amber-50 px-3 py-2 text-sm text-amber-800'>
            <p>{message}</p>
            {isDisputed && order.disputeReason && <p className='mt-1'>Issue: {order.disputeReason}</p>}
            {!isDisputed && order.reviewFlaggedAt && (
                <p className='mt-1'>This job is under review because it was not confirmed in 48 hours.</p>
            )}
        </div>
    )
}