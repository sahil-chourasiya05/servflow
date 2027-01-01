import { useState, type FormEvent } from 'react'
import { Button, Textarea } from '@/components/ui'
import { getCategoryLabel, type ServiceCategory } from '@/constants/categories'
import { DEFAULT_RADIUS_KM, MIN_DESCRIPTION_LENGTH, RADIUS_OPTIONS_KM } from '@/constants/request'
import { useAddress, useGeolocation, useNearbyProviders } from '@/hooks'
import { createRequest } from '@/services/requestService'
import type { CreateRequestInput, RequestMode, ServiceRequest } from '@/types/request.types'
import { ModeSelector } from '../ModeSelector/ModeSelector'
import { ProviderPicker } from '../ProviderPicker/ProviderPicker'
import { PhotoUpload } from '../PhotoUpload/PhotoUpload'
import { ScheduleField } from '../ScheduleField/ScheduleField'
import { buildSchedule } from '@/utils/schedule'
import type { ScheduleDraft } from '@/types/request.types'
import { useAuth } from '@/hooks/useAuth'
import { RequestLocationField, type LocationSource } from '../RequestLocationField/RequestLocationField'
import { PageHeader } from '@/components/common/PageHeader/PageHeader'
import { Link } from 'react-router-dom'
import { CLIENT_HOME_PATH } from '@/constants/routes'
import { SCHEDULE_OPTIONS } from '@/constants/schedule'
import { FormStep } from '../FormStep/FormStep'
import { ChipGroup } from '../ChipGroup/ChipGroup'

const RADIUS_OPTIONS = RADIUS_OPTIONS_KM.map((km) => ({ value: km as number, label: `${km} km` }))

interface FormErrors {
    description?: string
    location?: string
    providers?: string
    schedule?: string
}

interface RequestFormProps {
    category: ServiceCategory
    onCreated: (request: ServiceRequest) => void
}

export function RequestForm({ category, onCreated }: RequestFormProps) {
    const geo = useGeolocation()
    const { user } = useAuth()
    const savedAddresses = user?.role === 'client' ? user.savedAddresses : []

    const [source, setSource] = useState<LocationSource>('saved')
    const [savedIndex, setSavedIndex] = useState(0)

    const saved = savedAddresses[savedIndex]
    const activeSource: LocationSource = saved ? source : 'current'
    const location = activeSource === 'saved' ? saved?.location ?? null : geo.location
    const { address, isLoading: isAddressLoading } = useAddress(geo.location)

    const [mode, setMode] = useState<RequestMode>('broadcast')
    const [radiusKm, setRadiusKm] = useState<number>(DEFAULT_RADIUS_KM)
    const [description, setDescription] = useState('')
    const [selectedIds, setSelectedIds] = useState<string[]>([])
    const [errors, setErrors] = useState<FormErrors>({})
    const [submitError, setSubmitError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [photoUrl, setPhotoUrl] = useState<string | null>(null)
    const [isPhotoUploading, setIsPhotoUploading] = useState(false)
    const [draft, setDraft] = useState<ScheduleDraft>({ option: 'within', hours: '4', dateTime: '', date: '' })

    const nearby = useNearbyProviders(
        mode === 'direct' && location
            ? {
                category,
                longitude: location.coordinates[0],
                latitude: location.coordinates[1],
                radiusKm,
            }
            : null
    )

    const selectedProviderIds = selectedIds.filter((id) =>
        nearby.providers.some((provider) => provider.id === id)
    )

    const toggleProvider = (providerId: string) => {
        setSelectedIds((prev) =>
            prev.includes(providerId) ? prev.filter((id) => id !== providerId) : [...prev, providerId]
        )
    }

    const validate = (): FormErrors => {
        const next: FormErrors = {}

        if (description.trim().length < MIN_DESCRIPTION_LENGTH) {
            next.description = `Describe the problem in at least ${MIN_DESCRIPTION_LENGTH} characters`
        }
        if (!location) next.location = 'Detect your location to continue'
        if (mode === 'direct' && selectedProviderIds.length === 0) {
            next.providers = 'Select at least one provider'
        }

        return next
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (isPhotoUploading) return
        setSubmitError('')

        const { schedule, error: scheduleError } = buildSchedule(draft)
        const nextErrors = validate()
        if (scheduleError) nextErrors.schedule = scheduleError
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0 || !location || !schedule) return

        const base = {
            category,
            description: description.trim(),
            photoUrl: photoUrl ?? undefined,
            longitude: location.coordinates[0],
            latitude: location.coordinates[1],
            schedule,
        }

        const input: CreateRequestInput =
            mode === 'broadcast'
                ? { ...base, mode: 'broadcast', radiusKm }
                : { ...base, mode: 'direct', targetProviders: selectedProviderIds }

        setIsSubmitting(true)
        try {
            onCreated(await createRequest(input))
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : 'Could not send your request')
            setIsSubmitting(false)
            if (mode === 'direct') nearby.reload()
        }
    }

    const submitLabel =
        mode === 'direct' && selectedProviderIds.length > 0
            ? `Send to ${selectedProviderIds.length} selected ${selectedProviderIds.length === 1 ? 'provider' : 'providers'}`
            : 'Send request'

    const summary = [
        ['Service', getCategoryLabel(category)],
        ['Send to', mode === 'broadcast' ? `Providers within ${radiusKm} km` : `${selectedProviderIds.length} selected`],
        ['Where', activeSource === 'saved' ? saved?.label : location ? address ?? 'Current location' : 'Not detected yet'],
        ['When', draft.option === 'within' ? `Within ${draft.hours || '?'} hours` : SCHEDULE_OPTIONS.find((item) => item.value === draft.option)?.label],
        ['Photo', photoUrl ? 'Added' : 'Not added'],
    ]

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-6'>
            <div>
                <Link to={CLIENT_HOME_PATH} className='text-sm text-muted hover:text-fg'>← All services</Link>
                <div className='mt-2'>
                    <PageHeader title={`${getCategoryLabel(category)} request`}>Four quick steps and providers can start bidding.</PageHeader>
                </div>
            </div>

            <div className='grid items-start gap-6 lg:grid-cols-[1fr_20rem]'>
                <div className='flex flex-col gap-4'>
                    <FormStep step={1} title='Who should get it?'>
                        <ModeSelector value={mode} onChange={setMode} />
                        <ChipGroup
                            label={mode === 'direct' ? 'Show providers within' : 'Send to providers within'}
                            options={RADIUS_OPTIONS}
                            value={radiusKm}
                            onChange={setRadiusKm}
                        />
                        {mode === 'direct' && (
                            <div className='flex flex-col gap-1'>
                                <ProviderPicker
                                    providers={nearby.providers}
                                    selectedIds={selectedProviderIds}
                                    isLoading={nearby.isLoading}
                                    error={nearby.error}
                                    hasLocation={location !== null}
                                    radiusKm={radiusKm}
                                    onToggle={toggleProvider}
                                    onRetry={nearby.reload}
                                />
                                {errors.providers && <p className='text-xs text-red-600'>{errors.providers}</p>}
                            </div>
                        )}
                    </FormStep>

                    <FormStep step={2} title='Where?'>
                        <RequestLocationField
                            savedAddresses={savedAddresses}
                            source={activeSource}
                            selectedIndex={savedIndex}
                            geo={geo}
                            address={address}
                            isAddressLoading={isAddressLoading}
                            error={errors.location}
                            onSourceChange={setSource}
                            onSelect={setSavedIndex}
                        />
                    </FormStep>

                    <FormStep step={3} title='When?'>
                        <ScheduleField value={draft} error={errors.schedule} onChange={setDraft} />
                    </FormStep>

                    <FormStep step={4} title="What's the problem?">
                        <Textarea
                            label='Describe the problem'
                            name='description'
                            rows={5}
                            placeholder='e.g., Ceiling fan is making noise and runs slowly'
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            error={errors.description}
                        />
                        <PhotoUpload value={photoUrl} onChange={setPhotoUrl} onUploadingChange={setIsPhotoUploading} />
                    </FormStep>
                </div>

                <aside className='card flex flex-col gap-4 lg:sticky lg:top-6'>
                    <h2 className='font-display text-lg font-bold'>Your request</h2>
                    <dl className='space-y-3 text-sm'>
                        {summary.map(([label, value]) => (
                            <div key={label} className='flex justify-between gap-4'>
                                <dt className='text-muted'>{label}</dt>
                                <dd className='text-right font-medium'>{value}</dd>
                            </div>
                        ))}
                    </dl>
                    {submitError && <p role='alert' className='alert-error'>{submitError}</p>}
                    <Button type='submit' isLoading={isSubmitting} disabled={isPhotoUploading}>{submitLabel}</Button>
                    <p className='text-center text-xs text-muted'>No payment now. You pay only when you accept a bid.</p>
                </aside>
            </div>
        </form>
    )
}