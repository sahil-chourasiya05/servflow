import { useState } from 'react'
import { Button } from '@/components/ui'
import { getCategoryLabel } from '@/constants/categories'
import type { IncomingRequest } from '@/types/request.types'
import { PlaceBidForm } from '../PlaceBidForm/PlaceBidForm'
import { PhotoThumbnail } from '@/components/common'
import { formatSchedule, formatVisit } from '@/utils/schedule'

interface RequestCardProps {
    request: IncomingRequest
    onBidPlaced: () => void
}

export function RequestCard({ request, onBidPlaced }: RequestCardProps) {
    const [isBidding, setIsBidding] = useState(false)
    const { myBid } = request

    return (
        <article className='card flex flex-col gap-4'>
            <div className='flex items-start justify-between gap-3'>
                <div>
                    <h3 className='font-semibold'>{getCategoryLabel(request.category)}</h3>
                    <p className='text-xs text-muted'>Posted {new Date(request.createdAt).toLocaleString()}</p>
                </div>
                <span className='badge bg-primary/10 text-primary'>
                    {request.mode === 'direct' ? 'Sent to you' : 'Nearby'}
                </span>
            </div>

            <p className='text-sm'>{request.description}</p>

            <div className='space-y-1 rounded-xl bg-soft p-3 text-sm'>
                <p><span className='text-muted'>Needed:</span> {formatSchedule(request.schedule)}</p>
                {request.address && <p><span className='text-muted'>Location:</span> {request.address}</p>}
            </div>

            {request.photoUrl && <div><PhotoThumbnail src={request.photoUrl} alt='Problem photo' /></div>}

            <div className='mt-auto border-t border-line pt-4'>
                {myBid ? (
                    <p className='rounded-xl bg-green-500/15 px-3 py-2 text-sm text-green-600'>
                        Your bid: ₹{myBid.price} · {formatVisit(myBid.scheduledAt)} (waiting for the client)
                    </p>
                ) : isBidding ? (
                    <PlaceBidForm
                        requestId={request.requestId}
                        schedule={request.schedule}
                        onPlaced={() => {
                            setIsBidding(false)
                            onBidPlaced()
                        }}
                        onCancel={() => setIsBidding(false)}
                    />
                ) : (
                    <Button type='button' onClick={() => setIsBidding(true)}>Place bid</Button>
                )}
            </div>
        </article>
    )
}