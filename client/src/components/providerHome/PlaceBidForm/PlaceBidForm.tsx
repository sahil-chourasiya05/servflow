import { useState, type FormEvent } from 'react'
import { Button, Input, Textarea } from '@/components/ui'
import {
    MAX_BID_NOTE_LENGTH,
    MAX_BID_PRICE,
    MIN_BID_PRICE,
} from '@/constants/bid'
import { placeBid } from '@/services/bidService'
import type { Bid } from '@/types/bid.types'
import type { Schedule } from '@/types/request.types'
import { formatSchedule, toDateTimeInput } from '@/utils/schedule'

interface PlaceBidFormProps {
    requestId: string
    onPlaced: (bid: Bid) => void
    onCancel: () => void
    schedule: Schedule
}

interface FormErrors {
    price?: string
    visitTime?: string
    note?: string
}

const isWholeNumberBetween = (value: string, min: number, max: number) => {
    const number = Number(value)
    return value !== '' && Number.isInteger(number) && number >= min && number <= max
}

export function PlaceBidForm({ requestId, onPlaced, onCancel, schedule }: PlaceBidFormProps) {
    const [price, setPrice] = useState('')
    const [visitTime, setVisitTime] = useState(
        schedule.kind === 'exact' ? toDateTimeInput(new Date(schedule.end)) : ''
    )
    const [note, setNote] = useState('')
    const [errors, setErrors] = useState<FormErrors>({})
    const [submitError, setSubmitError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const validate = (): FormErrors => {
        const next: FormErrors = {}

        if (!isWholeNumberBetween(price, MIN_BID_PRICE, MAX_BID_PRICE)) {
            next.price = `Enter a whole amount from ₹${MIN_BID_PRICE} to ₹${MAX_BID_PRICE}`
        }
        if (!visitTime) next.visitTime = 'Select when you can visit'
        if (note.length > MAX_BID_NOTE_LENGTH) {
            next.note = `Note cannot exceed ${MAX_BID_NOTE_LENGTH} characters`
        }

        return next
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSubmitError('')

        const nextErrors = validate()
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) return

        setIsSubmitting(true)
        try {
            const bid = await placeBid(requestId, {
                price: Number(price),
                scheduledAt: new Date(visitTime).toISOString(),
                note: note.trim() || undefined,
            })
            onPlaced(bid)
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : 'Could not place your bid')
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-3'>
            {submitError && (
                <p role='alert' className='rounded bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {submitError}
                </p>
            )}

            <Input
                label='Your price (₹)'
                name='price'
                type='number'
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                error={errors.price}
            />
            <p className='text-xs text-amber-700'>
                Include your travel fee in this price. No extra travel charge is paid.
            </p>
            <p className='text-xs text-gray-500'>Client needs: {formatSchedule(schedule)}</p>
            <Input
                label='When can you visit?'
                name='visitTime'
                type='datetime-local'
                value={visitTime}
                onChange={(e) => setVisitTime(e.target.value)}
                error={errors.visitTime}
            />
            <Textarea
                label='Note (optional)'
                name='note'
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                error={errors.note}
            />

            <div className='flex gap-2'>
                <Button type='submit' isLoading={isSubmitting}>
                    Send bid
                </Button>
                <button
                    type='button'
                    onClick={onCancel}
                    className='rounded border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50'
                >
                    Cancel
                </button>
            </div>
        </form>
    )
}