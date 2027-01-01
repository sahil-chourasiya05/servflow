import { Link } from 'react-router-dom'
import { PhotoThumbnail } from '@/components/common'
import { getCategoryLabel } from '@/constants/categories'
import { CLIENT_ORDERS_PATH, getRequestBidsPath } from '@/constants/routes'
import type { MyRequest, RequestStatus } from '@/types/request.types'
import { formatSchedule } from '@/utils/schedule'

const STATUS_LABELS: Record<RequestStatus, string> = {
    open: 'Open',
    closed: 'Provider selected',
    expired: 'Expired',
    cancelled: 'Cancelled',
}

const STATUS_STYLES: Record<RequestStatus, string> = {
    open: 'bg-primary/10 text-primary',
    closed: 'bg-green-500/15 text-green-600',
    expired: 'bg-soft text-muted',
    cancelled: 'bg-soft text-muted',
}

interface MyRequestCardProps {
    request: MyRequest
    isCancelling: boolean
    onCancel: (requestId: string) => void
}

export function MyRequestCard({ request, isCancelling, onCancel }: MyRequestCardProps) {
    const handleCancel = () => {
        if (window.confirm('Cancel this request? Providers will no longer see it.')) {
            onCancel(request._id)
        }
    }

    return (
        <div className='card'>
            <div className='flex items-start justify-between gap-3'>
                <div>
                    <p className='font-medium'>{getCategoryLabel(request.category)}</p>
                    <p className='text-xs text-muted'>
                        {new Date(request.createdAt).toLocaleString()}
                    </p>
                </div>
                <span className={`badge ${STATUS_STYLES[request.status]}`}>
                    {STATUS_LABELS[request.status]}
                </span>
            </div>

            <p className='mt-2 text-sm text-fg'>{request.description}</p>
            <p className='mt-1 text-sm font-medium text-fg'>Needed: {formatSchedule(request.schedule)}</p>
            {request.address && <p className='mt-1 text-xs text-muted'>Location: {request.address}</p>}
            {request.photoUrl && <PhotoThumbnail src={request.photoUrl} alt='Problem photo' />}

            <p className='mt-3 text-sm text-fg'>
                {request.bidCount} {request.bidCount === 1 ? 'bid' : 'bids'}
                {request.status === 'open' &&
                    ` · open until ${new Date(request.expiresAt).toLocaleString([], {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                    })}`}
            </p>

            <div className='mt-4 flex gap-2'>
                {request.status === 'open' && (
                    <>
                        <Link
                            to={getRequestBidsPath(request._id)}
                            className='btn-primary'
                        >
                            View bids
                        </Link>
                        <button
                            type='button'
                            disabled={isCancelling}
                            onClick={handleCancel}
                            className='btn-secondary'
                        >
                            {isCancelling ? 'Please wait...' : 'Cancel request'}
                        </button>
                    </>
                )}

                {request.status === 'closed' && request.orderId && (
                    <Link
                        to={CLIENT_ORDERS_PATH}
                        className='btn-primary'
                    >
                        View order
                    </Link>
                )}
            </div>
        </div>
    )
}