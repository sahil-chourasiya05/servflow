import { Button } from '@/components/ui'
import { getCategoryLabel } from '@/constants/categories'
import type { BidStatus, RequestBid } from '@/types/bid.types'
import { RatingStars } from '@/components/common'
import { formatVisit } from '@/utils/schedule'

const STATUS_STYLES: Record<BidStatus, string> = {
    pending: 'bg-soft text-muted',
    accepted: 'bg-green-500/15 text-green-600',
    rejected: 'bg-soft text-muted'
}

interface BidCardProps {
    bid: RequestBid
    canAccept: boolean
    isBusy: boolean
    isAccepting: boolean
    onAccept: (bidId: string) => void
}

export function BidCard({ bid, canAccept, isBusy, isAccepting, onAccept }: BidCardProps) {
    const { provider } = bid

    return (
        <div className='card'>
            <div className='flex items-start justify-between gap-3'>
                <div>
                    <p className='font-medium'>{provider.name}</p>
                    <p className='text-xs text-muted'>
                        {getCategoryLabel(provider.category)}
                    </p>
                    {provider.address && <p className='text-xs text-muted'>{provider.address}</p>}
                    <RatingStars average={provider.ratingAverage} count={provider.ratingCount} />
                </div>
                <span className={`badge capitalize ${STATUS_STYLES[bid.status]}`}>
                    {bid.status}
                </span>
            </div>

            <p className='mt-3 text-sm text-muted'>visit: {formatVisit(bid.scheduledAt)}</p>

            {bid.status === 'pending' ? (
                <dl className='mt-2 space-y-1 rounded-xl bg-soft px-3 py-2 text-sm'>
                    <div className='flex justify-between'>
                        <dt>Provider demand</dt>
                        <dd>₹{bid.price}</dd>
                    </div>
                    <div className='flex justify-between'>
                        <dt>Platform fee</dt>
                        <dd>+ ₹{bid.platformFee}</dd>
                    </div>
                    <div className='flex justify-between border-t border-line pt-1 text-base font-semibold'>
                        <dt>Total</dt>
                        <dd>₹{bid.totalAmount}</dd>
                    </div>
                </dl>
            ) : (
                <p className='mt-2 text-xl font-semibold'>₹{bid.price}</p>
            )}

            {bid.note && <p className='mt-2 text-sm text-muted'>{bid.note}</p>}

            {canAccept && bid.status === 'pending' && (
                <div className='mt-4'>
                    <Button type='button' isLoading={isAccepting} disabled={isBusy} onClick={() => onAccept(bid._id)}>
                        Pay ₹{bid.totalAmount} & accept
                    </Button>
                </div>
            )}
        </div>
    )
}