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
        <div className='rounded bg-white p-4 shadow'>
            <div className='flex items-center justify-between'>
                <span className='font-medium'>{getCategoryLabel(request.category)}</span>
                <span className='text-xs text-gray-500'>
                    {new Date(request.createdAt).toLocaleTimeString()}
                </span>
            </div>
            <p className='mt-2 text-sm text-gray-700'>{request.description}</p>
            <p className='mt-1 text-sm font-medium text-gray-700'>Needed: {formatSchedule(request.schedule)}</p>
            {request.address && <p className='mt-1 text-xs text-gray-500'>Location: {request.address}</p>}
            {request.photoUrl && <PhotoThumbnail src={request.photoUrl} alt='Problem photo' />}
            <span className='mt-3 inline-block rounded bg-blue-50 px-2 py-1 text-xs text-blue-700'>
                {request.mode === 'direct' ? 'Sent to you directly' : 'Nearby request'}
            </span>

            <div className='mt-4'>
                {myBid ? (
                    <p className='rounded bg-green-50 px-3 py-2 text-sm text-green-700'>
                        Your bid: ₹{myBid.price} · {formatVisit(myBid.scheduledAt)} min (waiting for the client)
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
                    <Button type='button' onClick={() => setIsBidding(true)}>
                        Place bid
                    </Button>
                )}
            </div>
        </div>
    )
}