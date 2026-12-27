const BUMPS = Array.from({ length: 10 }, (_, index) => {
    const angle = (index * Math.PI) / 5
    return { x: 12 + 8.5 * Math.cos(angle), y: 12 + 8.5 * Math.sin(angle) }
})

export function PurchasedBadge() {
    return (
        <svg viewBox='0 0 24 24' role='img' aria-label='Purchased' className='h-3 w-3 shrink-0'>
            <g className='fill-green-600'>
                <circle cx='12' cy='12' r='9' />
                {BUMPS.map(({ x, y }, index) => (
                    <circle key={index} cx={x} cy={y} r='1.8' />
                ))}
            </g>
            <path
                d='M7.5 12.5l3 3 6-6.5'
                fill='none'
                stroke='white'
                strokeWidth='2.5'
                strokeLinecap='round'
                strokeLinejoin='round'
            />
        </svg>
    )
}