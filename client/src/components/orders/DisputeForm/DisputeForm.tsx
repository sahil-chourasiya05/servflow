import { useState, type FormEvent } from 'react'
import { Button, Textarea } from '@/components/ui'
import { MAX_DISPUTE_REASON_LENGTH, MIN_DISPUTE_REASON_LENGTH } from '@/constants/order'
import { disputeOrder } from '@/services/orderService'

interface DisputeFormProps {
    orderId: string
    onSubmitted: () => void
    onClose: () => void
}

export function DisputeForm({ orderId, onSubmitted, onClose }: DisputeFormProps) {
    const [reason, setReason] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const text = reason.trim()
        if (text.length < MIN_DISPUTE_REASON_LENGTH || text.length > MAX_DISPUTE_REASON_LENGTH) {
            setError(`Use ${MIN_DISPUTE_REASON_LENGTH} to ${MAX_DISPUTE_REASON_LENGTH} characters`)
            return
        }

        setError('')
        setIsSubmitting(true)

        try {
            await disputeOrder(orderId, text)
            onClose()
            onSubmitted()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not report the issue')
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className='mt-4 flex flex-col gap-2'>
            <Textarea
                label='What went wrong?'
                name='reason'
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                error={error}
            />
            <div className='flex gap-2'>
                <Button type='submit' isLoading={isSubmitting}>
                    Submit issue
                </Button>
                <button
                    type='button'
                    onClick={onClose}
                    className='rounded border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50'
                >
                    Close
                </button>
            </div>
        </form>
    )
}