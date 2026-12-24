import { Button } from '@/components/ui'
import { getCategoryLabel } from '@/constants/categories'
import type { BidStatus, RequestBid } from '@/types/bid.types'
import { RatingStars } from '@/components/common'
import { formatVisit } from '@/utils/schedule'

const STATUS_STYLES: Record<BidStatus, string> = {
    pending: 'bg-gray-100 text-gray-600',
    accepted: 'bg-green-50 text-green-700',
    rejected: 'bg-gray-100 text-gray-400',
}

interface BidCardProps {
    bid: RequestBid
    canAccept: boolean
    isAccepting: boolean
    onAccept: (bidId: string) => void
}

export function BidCard({ bid, canAccept, isAccepting, onAccept }: BidCardProps) {
    const { provider } = bid

    return (
        <div className='rounded bg-white p-4 shadow'>
            <div className='flex items-start justify-between gap-3'>
                <div>
                    <p className='font-medium'>{provider.name}</p>
                    <p className='text-xs text-gray-500'>
                        {getCategoryLabel(provider.category)} · travel fee ₹{provider.travelFee}
                    </p>
                    {provider.address && <p className='text-xs text-gray-500'>{provider.address}</p>}
                    <RatingStars average={provider.ratingAverage} count={provider.ratingCount} />
                </div>
                <span className={`rounded px-2 py-1 text-xs capitalize ${STATUS_STYLES[bid.status]}`}>
                    {bid.status}
                </span>
            </div>

            <div className='mt-3 flex items-baseline gap-4'>
                <span className='text-xl font-semibold'>₹{bid.price}</span>
                <span className='text-sm text-gray-600'>visit: {formatVisit(bid.scheduledAt)}</span>
            </div>

            {bid.note && <p className='mt-2 text-sm text-gray-700'>{bid.note}</p>}

            {canAccept && bid.status === 'pending' && (
                <div className='mt-4'>
                    <Button type='button' isLoading={isAccepting} onClick={() => onAccept(bid._id)}>
                        Accept
                    </Button>
                </div>
            )}
        </div>
    )
}