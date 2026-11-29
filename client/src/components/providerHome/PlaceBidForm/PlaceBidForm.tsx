import { useState, type FormEvent } from 'react'
import { Button, Input, Textarea } from '@/components/ui'
import {
    MAX_BID_NOTE_LENGTH,
    MAX_BID_PRICE,
    MAX_ETA_MINUTES,
    MIN_BID_PRICE,
    MIN_ETA_MINUTES,
} from '@/constants/bid'
import { placeBid } from '@/services/bidService'
import type { Bid } from '@/types/bid.types'

interface PlaceBidFormProps {
    requestId: string
    onPlaced: (bid: Bid) => void
    onCancel: () => void
}

interface FormErrors {
    price?: string
    etaMinutes?: string
    note?: string
}

const isWholeNumberBetween = (value: string, min: number, max: number) => {
    const number = Number(value)
    return value !== '' && Number.isInteger(number) && number >= min && number <= max
}

export function PlaceBidForm({ requestId, onPlaced, onCancel }: PlaceBidFormProps) {
    const [price, setPrice] = useState('')
    const [etaMinutes, setEtaMinutes] = useState('')
    const [note, setNote] = useState('')
    const [errors, setErrors] = useState<FormErrors>({})
    const [submitError, setSubmitError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const validate = (): FormErrors => {
        const next: FormErrors = {}

        if (!isWholeNumberBetween(price, MIN_BID_PRICE, MAX_BID_PRICE)) {
            next.price = `Enter a whole amount from ₹${MIN_BID_PRICE} to ₹${MAX_BID_PRICE}`
        }
        if (!isWholeNumberBetween(etaMinutes, MIN_ETA_MINUTES, MAX_ETA_MINUTES)) {
            next.etaMinutes = `Enter whole minutes from ${MIN_ETA_MINUTES} to ${MAX_ETA_MINUTES}`
        }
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
                etaMinutes: Number(etaMinutes),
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
            <Input
                label='Arrival time (minutes)'
                name='etaMinutes'
                type='number'
                value={etaMinutes}
                onChange={(e) => setEtaMinutes(e.target.value)}
                error={errors.etaMinutes}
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