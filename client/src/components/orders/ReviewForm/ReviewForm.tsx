import { useState, type FormEvent } from 'react'
import { Button, Textarea } from '@/components/ui'
import { MAX_RATING, MAX_REVIEW_COMMENT_LENGTH } from '@/constants/review'
import { submitReview } from '@/services/reviewService'

interface ReviewFormProps {
    orderId: string
    onSubmitted: () => void
}

export function ReviewForm({ orderId, onSubmitted }: ReviewFormProps) {
    const [rating, setRating] = useState(0)
    const [comment, setComment] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')

        if (rating === 0) {
            setError('Please choose a rating')
            return
        }
        if (comment.length > MAX_REVIEW_COMMENT_LENGTH) {
            setError(`Comment cannot exceed ${MAX_REVIEW_COMMENT_LENGTH} characters`)
            return
        }

        setIsSubmitting(true)
        try {
            await submitReview(orderId, { rating, comment: comment.trim() || undefined })
            onSubmitted()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not submit your review')
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-3'>
            <p className='text-sm font-medium'>Rate this provider</p>

            <div role='radiogroup' aria-label='Rating' className='flex gap-1'>
                {Array.from({ length: MAX_RATING }, (_, index) => index + 1).map((value) => (
                    <button
                        key={value}
                        type='button'
                        role='radio'
                        aria-checked={rating === value}
                        aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                        onClick={() => setRating(value)}
                        className={`text-2xl ${value <= rating ? 'text-amber-500' : 'text-gray-300'}`}
                    >
                        ★
                    </button>
                ))}
            </div>

            <Textarea
                label='Comment (optional)'
                name='comment'
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
            />

            {error && (
                <p role='alert' className='text-sm text-red-700'>
                    {error}
                </p>
            )}

            <div>
                <Button type='submit' isLoading={isSubmitting}>
                    Submit review
                </Button>
            </div>
        </form>
    )
}