import { useState } from 'react'
import { LocationField } from '@/components/common'
import { Button, Input } from '@/components/ui'
import { MAX_ADDRESS_LABEL_LENGTH, MAX_SAVED_ADDRESSES } from '@/constants/profile'
import { useAddress, useAuth, useGeolocation, useToast } from '@/hooks'
import { updateProfile } from '@/services/profileService'
import type { GeoPoint } from '@/types/auth.types'
import type { SavedAddressInput } from '@/types/profile.types'

export function SavedAddresses() {
    const { user, refreshUser } = useAuth()
    const { showToast } = useToast()
    const geo = useGeolocation()
    const detected = useAddress(geo.location)

    const [addresses, setAddresses] = useState<SavedAddressInput[]>(() =>
        user?.role === 'client'
            ? user.savedAddresses.map(({ label, location, address }) => ({ label, location, address }))
            : []
    )
    const [label, setLabel] = useState('')
    const [usedLocation, setUsedLocation] = useState<GeoPoint | null>(null)
    const [error, setError] = useState('')
    const [isSaving, setIsSaving] = useState(false)

    const handleAdd = () => {
        const trimmed = label.trim()

        if (addresses.length >= MAX_SAVED_ADDRESSES) {
            setError(`You can save up to ${MAX_SAVED_ADDRESSES} addresses`)
        } else if (trimmed.length === 0 || trimmed.length > MAX_ADDRESS_LABEL_LENGTH) {
            setError(`Label must be 1 to ${MAX_ADDRESS_LABEL_LENGTH} characters`)
        } else if (!geo.location || geo.location === usedLocation) {
            setError('Detect the location of this address first')
        } else {
            setError('')
            setAddresses((current) => [...current, { label: trimmed, location: geo.location as GeoPoint, address: detected.address ?? undefined }])
            setUsedLocation(geo.location)
            setLabel('')
        }
    }

    const handleRemove = (index: number) => {
        setAddresses((current) => current.filter((_, position) => position !== index))
    }

    const handleSave = async () => {
        setError('')
        setIsSaving(true)

        try {
            await updateProfile({ savedAddresses: addresses.map(({ label, location }) => ({ label, location })) })
            await refreshUser()
            showToast('Addresses saved', 'success')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not save addresses')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className='flex flex-col gap-4 rounded-xl bg-white p-6 shadow'>
            <h3 className='font-semibold'>
                Saved addresses ({addresses.length}/{MAX_SAVED_ADDRESSES})
            </h3>

            {addresses.length === 0 ? (
                <p className='text-sm text-gray-500'>No saved addresses yet.</p>
            ) : (
                <ul className='flex flex-col gap-2'>
                    {addresses.map((address, index) => (
                        <li key={`${address.label}-${index}`} className='flex items-center justify-between rounded border border-gray-200 px-3 py-2 text-sm'>
                            <span>
                                <span className='font-medium'>{address.label}</span>
                                <span className='ml-2 text-xs text-gray-500'>
                                    {address.address ||
                                        `(${address.location.coordinates[1].toFixed(4)}, ${address.location.coordinates[0].toFixed(4)})`}
                                </span>
                            </span>
                            <button type='button' onClick={() => handleRemove(index)} className='text-red-600 underline'>
                                Remove
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <div className='flex flex-col gap-3 border-t border-gray-100 pt-4'>
                <Input label='New address label' name='addressLabel' placeholder='Home, Office...' value={label} onChange={(e) => setLabel(e.target.value)} />
                <LocationField
                    label='Location of this address'
                    location={geo.location}
                    isLoading={geo.isLoading}
                    error={geo.error}
                    address={detected.address}
                    isAddressLoading={detected.isLoading}
                    onDetect={geo.detect}
                />
                <div>
                    <button type='button' onClick={handleAdd} className='rounded border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50'>
                        Add address
                    </button>
                </div>
            </div>

            {error && (
                <p role='alert' className='text-sm text-red-700'>
                    {error}
                </p>
            )}

            <Button type='button' isLoading={isSaving} onClick={handleSave}>
                Save addresses
            </Button>
        </div>
    )
}