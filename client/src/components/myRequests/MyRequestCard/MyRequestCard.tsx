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

    const categoryLabel = getCategoryLabel(request.category)

    return (
        <article className='card flex flex-col gap-4'>
            <div className='flex items-start gap-3'>
                <span aria-hidden='true' className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-display text-lg font-bold text-primary'>
                    {categoryLabel.charAt(0)}
                </span>
                <div className='min-w-0 flex-1'>
                    <h2 className='font-semibold'>{categoryLabel}</h2>
                    <p className='text-xs text-muted'>Posted {new Date(request.createdAt).toLocaleString()}</p>
                </div>
                <span className={`badge ${STATUS_STYLES[request.status]}`}>{STATUS_LABELS[request.status]}</span>
            </div>

            <p className='text-sm'>{request.description}</p>

            <div className='space-y-1 rounded-xl bg-soft p-3 text-sm'>
                <p><span className='text-muted'>Needed:</span> {formatSchedule(request.schedule)}</p>
                {request.address && <p><span className='text-muted'>Location:</span> {request.address}</p>}
                {request.status === 'open' && (
                    <p>
                        <span className='text-muted'>Open until:</span>{' '}
                        {new Date(request.expiresAt).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </p>
                )}
            </div>

            {request.photoUrl && (
                <div>
                    <PhotoThumbnail src={request.photoUrl} alt='Problem photo' />
                </div>
            )}

            <div className='mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4'>
                <p className='text-sm text-muted'>
                    <span className='mr-1 font-display text-2xl font-bold text-fg'>{request.bidCount}</span>
                    {request.bidCount === 1 ? 'bid' : 'bids'}
                </p>

                <div className='flex flex-wrap gap-2'>
                    {request.status === 'open' && (
                        <>
                            <button type='button' disabled={isCancelling} onClick={handleCancel} className='btn-secondary'>
                                {isCancelling ? 'Please wait...' : 'Cancel request'}
                            </button>
                            <Link to={getRequestBidsPath(request._id)} className='btn-primary'>View bids</Link>
                        </>
                    )}
                    {request.status === 'closed' && request.orderId && (
                        <Link to={CLIENT_ORDERS_PATH} className='btn-primary'>View order</Link>
                    )}
                </div>
            </div>
        </article>
    )
}