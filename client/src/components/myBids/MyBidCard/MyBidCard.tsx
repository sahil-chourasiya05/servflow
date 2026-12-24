import { Link } from 'react-router-dom'
import { PhotoThumbnail } from '@/components/common'
import { getCategoryLabel } from '@/constants/categories'
import { PROVIDER_ORDERS_PATH } from '@/constants/routes'
import type { BidOutcome, MyBid } from '@/types/bid.types'
import { formatVisit } from '@/utils/schedule'

const OUTCOMES: Record<BidOutcome, { label: string; style: string }> = {
    waiting: { label: 'Waiting for client', style: 'bg-blue-50 text-blue-700' },
    won: { label: 'You won', style: 'bg-green-50 text-green-700' },
    lost: { label: 'Not selected', style: 'bg-gray-100 text-gray-500' },
    cancelled: { label: 'Request cancelled', style: 'bg-gray-100 text-gray-500' },
    expired: { label: 'Expired', style: 'bg-gray-100 text-gray-500' },
}

export function MyBidCard({ bid }: { bid: MyBid }) {
    const outcome = OUTCOMES[bid.outcome]

    return (
        <div className='rounded bg-white p-4 shadow'>
            <div className='flex items-start justify-between gap-3'>
                <div>
                    <p className='font-medium'>{getCategoryLabel(bid.request.category)}</p>
                    <p className='text-xs text-gray-500'>
                        Bid on {new Date(bid.createdAt).toLocaleString()}
                    </p>
                </div>
                <span className={`rounded px-2 py-1 text-xs ${outcome.style}`}>{outcome.label}</span>
            </div>

            <p className='mt-2 text-sm text-gray-700'>{bid.request.description}</p>
            {bid.request.photoUrl && <PhotoThumbnail src={bid.request.photoUrl} alt='Problem photo' />}

            <div className='mt-3 flex items-baseline gap-4'>
                <span className='text-lg font-semibold'>₹{bid.price}</span>
                <span className='text-sm text-gray-600'>visit: {formatVisit(bid.scheduledAt)}</span>
            </div>
            {bid.note && <p className='mt-1 text-sm text-gray-600'>{bid.note}</p>}

            {bid.outcome === 'won' && (
                <Link
                    to={PROVIDER_ORDERS_PATH}
                    className='mt-3 inline-block rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700'
                >
                    View job
                </Link>
            )}
        </div>
    )
}