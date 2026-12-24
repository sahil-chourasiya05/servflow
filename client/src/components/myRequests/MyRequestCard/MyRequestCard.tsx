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
    open: 'bg-blue-50 text-blue-700',
    closed: 'bg-green-50 text-green-700',
    expired: 'bg-gray-100 text-gray-500',
    cancelled: 'bg-gray-100 text-gray-500',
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
        <div className='rounded bg-white p-4 shadow'>
            <div className='flex items-start justify-between gap-3'>
                <div>
                    <p className='font-medium'>{getCategoryLabel(request.category)}</p>
                    <p className='text-xs text-gray-500'>
                        {new Date(request.createdAt).toLocaleString()}
                    </p>
                </div>
                <span className={`rounded px-2 py-1 text-xs ${STATUS_STYLES[request.status]}`}>
                    {STATUS_LABELS[request.status]}
                </span>
            </div>

            <p className='mt-2 text-sm text-gray-700'>{request.description}</p>
            <p className='mt-1 text-sm font-medium text-gray-700'>Needed: {formatSchedule(request.schedule)}</p>
            {request.address && <p className='mt-1 text-xs text-gray-500'>Location: {request.address}</p>}
            {request.photoUrl && <PhotoThumbnail src={request.photoUrl} alt='Problem photo' />}

            <p className='mt-3 text-sm text-gray-600'>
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
                            className='rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700'
                        >
                            View bids
                        </Link>
                        <button
                            type='button'
                            disabled={isCancelling}
                            onClick={handleCancel}
                            className='rounded border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-60'
                        >
                            {isCancelling ? 'Please wait...' : 'Cancel request'}
                        </button>
                    </>
                )}

                {request.status === 'closed' && request.orderId && (
                    <Link
                        to={CLIENT_ORDERS_PATH}
                        className='rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700'
                    >
                        View order
                    </Link>
                )}
            </div>
        </div>
    )
}