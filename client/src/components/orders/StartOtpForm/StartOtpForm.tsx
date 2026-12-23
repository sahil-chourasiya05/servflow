import { useState, type FormEvent } from 'react'
import { Button, Input } from '@/components/ui'
import { START_OTP_LENGTH } from '@/constants/order'
import { updateOrderStatus } from '@/services/orderService'

interface StartOtpFormProps {
    orderId: string
    onStarted: () => void
    onClose: () => void
}

export function StartOtpForm({ orderId, onStarted, onClose }: StartOtpFormProps) {
    const [otp, setOtp] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (otp.length !== START_OTP_LENGTH) {
            setError(`Enter the ${START_OTP_LENGTH}-digit OTP`)
            return
        }

        setError('')
        setIsSubmitting(true)
        try {
            await updateOrderStatus(orderId, 'start', otp)
            onStarted()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not start the job')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className='mt-4 flex flex-col gap-2'>
            <Input
                label='OTP from the client'
                id={`start-otp-${orderId}`}
                inputMode='numeric'
                autoComplete='off'
                autoFocus
                maxLength={START_OTP_LENGTH}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                error={error}
            />
            <div className='flex gap-2'>
                <Button type='submit' isLoading={isSubmitting}>
                    Verify and start
                </Button>
                <button
                    type='button'
                    disabled={isSubmitting}
                    onClick={onClose}
                    className='rounded border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-60'
                >
                    Close
                </button>
            </div>
        </form>
    )
}