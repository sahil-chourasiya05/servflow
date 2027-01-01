import type { GeoPoint } from '@/types/auth.types'

interface LocationFieldProps {
    label: string
    location: GeoPoint | null
    isLoading: boolean
    error?: string
    onDetect: () => void
    address?: string | null
    isAddressLoading?: boolean
}

export function LocationField({
    label,
    location,
    isLoading,
    error,
    onDetect,
    address,
    isAddressLoading = false,
}: LocationFieldProps) {
    return (
        <div className='flex flex-col gap-1'>
            <span className='text-sm font-medium text-fg'>{label}</span>
            <div className='flex items-center gap-3'>
                <button
                    type='button'
                    onClick={onDetect}
                    disabled={isLoading}
                    className='h-11 cursor-pointer rounded-lg border border-line px-4 text-sm font-medium hover:bg-soft disabled:opacity-60'
                >
                    {isLoading ? 'Detecting...' : location ? 'Refresh location' : 'Get my location'}
                </button>
                {location && (
                    <span className='text-xs text-green-700'>
                        {isAddressLoading
                            ? 'Finding address...'
                            : address ||
                            `Detected (${location.coordinates[1].toFixed(4)}, ${location.coordinates[0].toFixed(4)})`}
                    </span>
                )}
            </div>
            {error && <p className='text-xs text-red-600'>{error}</p>}
        </div>
    )
}