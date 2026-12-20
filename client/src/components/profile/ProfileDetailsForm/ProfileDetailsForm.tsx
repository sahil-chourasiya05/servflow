import { useState, type FormEvent } from 'react'
import { LocationField } from '@/components/common'
import { Button, Input, Select } from '@/components/ui'
import { SERVICE_CATEGORIES, type ServiceCategory } from '@/constants/categories'
import { useAddress, useAuth, useGeolocation, useToast } from '@/hooks'
import { updateProfile } from '@/services/profileService'
import type { UpdateProfileInput } from '@/types/profile.types'
import { isValidPhone } from '@/utils/validators'

interface FormErrors {
    name?: string
    phone?: string
    category?: string
    travelFee?: string
}

export function ProfileDetailsForm() {
    const { user, refreshUser } = useAuth()
    const { showToast } = useToast()
    const geo = useGeolocation()
    const detected = useAddress(geo.location)
    const provider = user?.role === 'provider' ? user : null

    const initialCategory =
        provider?.category && SERVICE_CATEGORIES.some((opt) => opt.value === provider.category)
            ? (provider.category as ServiceCategory)
            : ''

    const [name, setName] = useState(user?.name ?? '')
    const [phone, setPhone] = useState(user?.phone ?? '')
    const [travelFee, setTravelFee] = useState(provider ? String(provider.travelFee) : '')
    const [errors, setErrors] = useState<FormErrors>({})
    const [submitError, setSubmitError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [category, setCategory] = useState<ServiceCategory | ''>(initialCategory)

    const handleCategoryChange = (value: string) => {
        const isValid = SERVICE_CATEGORIES.some((opt) => opt.value === value)
        setCategory(isValid ? (value as ServiceCategory) : '')
    }

    const validate = (): FormErrors => {
        const next: FormErrors = {}
        const fee = Number(travelFee)

        if (name.trim().length < 2 || name.trim().length > 50) next.name = 'Name must be 2 to 50 characters'
        if (!isValidPhone(phone)) next.phone = 'Enter a valid 10-digit Indian mobile number'

        if (provider) {
            if (!category) next.category = 'Select your service category'
            if (travelFee === '' || Number.isNaN(fee) || fee < 0) next.travelFee = 'Enter a travel fee of 0 or more'
        }

        return next
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSubmitError('')

        const nextErrors = validate()
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        const input: UpdateProfileInput = { name: name.trim(), phone: phone.trim() }
        if (provider && category) {
            input.category = category
            input.travelFee = Number(travelFee)
            if (geo.location) input.location = geo.location
        }

        setIsSubmitting(true)
        try {
            await updateProfile(input)
            await refreshUser()
            showToast('Profile updated', 'success')
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : 'Could not update your profile')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-4 rounded-xl bg-white p-6 shadow'>
            <h3 className='font-semibold'>Your details</h3>

            {submitError && (
                <p role='alert' className='rounded bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {submitError}
                </p>
            )}

            <div className='flex flex-col gap-1'>
                <Input label='Email' name='email' value={user?.email ?? ''} disabled readOnly />
                <p className='text-xs text-gray-500'>Email cannot be changed.</p>
            </div>

            <Input label='Full name' name='name' value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
            <Input label='Phone' name='phone' type='tel' value={phone} onChange={(e) => setPhone(e.target.value)} error={errors.phone} />

            {provider && (
                <>
                    <Select
                        label='Service category'
                        name='category'
                        options={SERVICE_CATEGORIES}
                        value={category}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        error={errors.category}
                    />
                    <Input
                        label='Travel fee (INR)'
                        name='travelFee'
                        type='number'
                        min={0}
                        value={travelFee}
                        onChange={(e) => setTravelFee(e.target.value)}
                        error={errors.travelFee}
                    />
                    <LocationField
                        label='Service location (detect again only if you moved)'
                        location={geo.location ?? provider.location}
                        isLoading={geo.isLoading}
                        error={geo.error}
                        address={geo.location ? detected.address : provider.address}
                        isAddressLoading={geo.location ? detected.isLoading : false}
                        onDetect={geo.detect}
                    />
                </>
            )}

            <Button type='submit' isLoading={isSubmitting}>
                Save changes
            </Button>
        </form>
    )
}