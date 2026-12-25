import { useState } from 'react'
import { LocationField } from '@/components/common'
import type { useGeolocation } from '@/hooks'
import type { ClientUser } from '@/types/auth.types'

export type LocationSource = 'saved' | 'current'

interface RequestLocationFieldProps {
    savedAddresses: ClientUser['savedAddresses']
    source: LocationSource
    selectedIndex: number
    geo: ReturnType<typeof useGeolocation>
    address: string | null
    isAddressLoading: boolean
    error?: string
    onSourceChange: (source: LocationSource) => void
    onSelect: (index: number) => void
}

const tabClass = (isActive: boolean) =>
    `rounded border px-3 py-2 text-sm ${isActive ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-300 hover:bg-gray-50'}`

export function RequestLocationField({
    savedAddresses,
    source,
    selectedIndex,
    geo,
    address,
    isAddressLoading,
    error,
    onSourceChange,
    onSelect,
}: RequestLocationFieldProps) {
    const [isOpen, setIsOpen] = useState(false)
    const selected = savedAddresses[selectedIndex]

    const useCurrent = () => {
        setIsOpen(false)
        onSourceChange('current')
        if (!geo.location && !geo.isLoading) geo.detect()
    }

    return (
        <div className='flex flex-col gap-2'>
            {selected && (
                <div className='flex gap-2'>
                    <button type='button' className={tabClass(source === 'saved')} onClick={() => onSourceChange('saved')}>
                        Saved address
                    </button>
                    <button type='button' className={tabClass(source === 'current')} onClick={useCurrent}>
                        Current location
                    </button>
                </div>
            )}

            {source === 'saved' && selected ? (
                <div className='rounded border border-gray-300'>
                    <div className='flex items-center justify-between gap-3 px-3 py-2'>
                        <div>
                            <p className='text-sm font-medium'>{selected.label}</p>
                            {selected.address && <p className='text-xs text-gray-500'>{selected.address}</p>}
                        </div>
                        {savedAddresses.length > 1 && (
                            <button
                                type='button'
                                aria-label='Show other saved addresses'
                                aria-expanded={isOpen}
                                onClick={() => setIsOpen((open) => !open)}
                                className='rounded px-2 py-1 text-gray-600 hover:bg-gray-100'
                            >
                                {isOpen ? '▲' : '▼'}
                            </button>
                        )}
                    </div>

                    {isOpen &&
                        savedAddresses.map((saved, index) =>
                            index === selectedIndex ? null : (
                                <button
                                    key={saved._id ?? index}
                                    type='button'
                                    onClick={() => {
                                        onSelect(index)
                                        setIsOpen(false)
                                    }}
                                    className='block w-full border-t border-gray-200 px-3 py-2 text-left hover:bg-gray-50'
                                >
                                    <span className='block text-sm font-medium'>{saved.label}</span>
                                    {saved.address && <span className='block text-xs text-gray-500'>{saved.address}</span>}
                                </button>
                            )
                        )}
                </div>
            ) : (
                <LocationField
                    label='Your location'
                    location={geo.location}
                    isLoading={geo.isLoading}
                    error={geo.location ? undefined : geo.error || error}
                    address={address}
                    isAddressLoading={isAddressLoading}
                    onDetect={geo.detect}
                />
            )}
        </div>
    )
}