import { Button } from '@/components/ui'
import type { NearbyProvider } from '@/types/provider.types'
import { RatingStars } from '@/components/common'
import { formatLastSeen } from '@/utils/time'

interface ProviderPickerProps {
    providers: NearbyProvider[]
    selectedIds: string[]
    isLoading: boolean
    error: string
    hasLocation: boolean
    radiusKm: number
    onToggle: (providerId: string) => void
    onRetry: () => void
}

export function ProviderPicker({
    providers,
    selectedIds,
    isLoading,
    error,
    hasLocation,
    radiusKm,
    onToggle,
    onRetry,
}: ProviderPickerProps) {
    if (!hasLocation) {
        return (
            <p className='rounded empty px-3 py-2 text-sm text-muted'>
                Detect your location to see providers near you.
            </p>
        )
    }

    if (isLoading) {
        return <p className='px-3 py-2 text-sm text-muted'>Finding providers near you...</p>
    }

    if (error) {
        return (
            <div className='flex flex-col items-start gap-2 rounded bg-red-50 px-3 py-2'>
                <p role='alert' className='alert-error'>
                    {error}
                </p>
                <Button type='button' onClick={onRetry}>
                    Try again
                </Button>
            </div>
        )
    }

    if (providers.length === 0) {
        return (
            <p className='rounded empty px-3 py-2 text-sm text-muted'>
                No online providers found within {radiusKm} km. Try a larger radius.
            </p>
        )
    }

    return (
        <div className='flex flex-col gap-2'>
            <p className='text-sm font-medium text-muted'>
                Providers near you ({selectedIds.length} selected)
            </p>
            <ul className='flex flex-col gap-2'>
                {providers.map((provider) => {
                    const selected = selectedIds.includes(provider.id)

                    return (
                        <li key={provider.id}>
                            <label
                                className={`option flex items-center gap-3 ${selected ? 'option-active' : ''}`}
                            >
                                <input
                                    type='checkbox'
                                    checked={selected}
                                    onChange={() => onToggle(provider.id)}
                                />
                                <span className='flex-1'>
                                    <span className='block text-sm font-medium'>
                                        {provider.name}
                                    </span>
                                    {provider.address && <span className='block text-xs text-muted'>{provider.address}
                                    </span>}
                                </span>
                                <span className='flex flex-col items-end gap-0.5'>
                                    <span className='text-xs text-muted'>
                                        {provider.distanceKm} km away · ₹{provider.travelFee}
                                    </span>
                                    <RatingStars average={provider.ratingAverage} count={provider.ratingCount} />
                                    <span className='text-xs text-muted'>{formatLastSeen(provider.lastSeenAt)}</span>
                                </span>
                            </label>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}