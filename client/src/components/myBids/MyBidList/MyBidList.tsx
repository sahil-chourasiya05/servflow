import { Button } from '@/components/ui'
import { useMyBids } from '@/hooks'
import { MyBidCard } from '../MyBidCard/MyBidCard'

export function MyBidList() {
    const { bids, isLoading, error, reload } = useMyBids()

    return (
        <div className='mx-auto flex max-w-xl flex-col gap-4'>
            <h2 className='text-lg font-semibold'>My bids</h2>

            {isLoading ? (
                <p className='text-sm text-gray-500'>Loading...</p>
            ) : error ? (
                <div className='flex flex-col items-start gap-2 rounded bg-red-50 px-3 py-2'>
                    <p role='alert' className='text-sm text-red-700'>
                        {error}
                    </p>
                    <Button type='button' onClick={reload}>
                        Try again
                    </Button>
                </div>
            ) : bids.length === 0 ? (
                <p className='rounded bg-gray-50 px-3 py-2 text-sm text-gray-500'>
                    No bids yet. Place a bid on an incoming request to see it here.
                </p>
            ) : (
                bids.map((bid) => <MyBidCard key={bid._id} bid={bid} />)
            )}
        </div>
    )
}