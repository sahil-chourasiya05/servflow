interface RatingStarsProps {
    average: number | null
    count: number
}

export function RatingStars({ average, count }: RatingStarsProps) {
    if (average === null) {
        return <span className='text-xs text-gray-400'>No ratings yet</span>
    }

    return (
        <span className='text-xs text-amber-600'>
            ★ {average.toFixed(1)} <span className='text-gray-500'>({count})</span>
        </span>
    )
}