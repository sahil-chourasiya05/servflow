import { useState, type FormEvent } from 'react'
import { Button, Input } from '@/components/ui'
import { OTP_LENGTH, OTP_RESEND_COOLDOWN_SECONDS } from '@/constants/otp'
import { useAuth, useCooldown, useToast } from '@/hooks'
import { resendVerification } from '@/services/authService'

interface VerifyEmailFormProps {
    email: string
    justSent: boolean
}

export function VerifyEmailForm({ email, justSent }: VerifyEmailFormProps) {
    const { verifyEmail } = useAuth()
    const { showToast } = useToast()
    const cooldown = useCooldown(OTP_RESEND_COOLDOWN_SECONDS, justSent)

    const [otp, setOtp] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isResending, setIsResending] = useState(false)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')

        if (otp.length !== OTP_LENGTH) {
            setError(`Enter the ${OTP_LENGTH}-digit code`)
            return
        }

        setIsSubmitting(true)
        try {
            await verifyEmail(email, otp)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not verify your email')
            setIsSubmitting(false)
        }
    }

    const handleResend = async () => {
        setError('')
        setIsResending(true)

        try {
            await resendVerification(email)
            cooldown.start()
            showToast('A new code has been sent to your email', 'success')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not send a new code')
        } finally {
            setIsResending(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-4'>
            <div className='text-center'>
                <h2 className='text-lg font-semibold'>Verify your email</h2>
                <p className='mt-1 text-sm text-gray-600'>
                    We sent a {OTP_LENGTH}-digit code to <span className='font-medium'>{email}</span>
                </p>
            </div>

            {error && (
                <p role='alert' className='rounded bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {error}
                </p>
            )}

            <Input
                label='Verification code'
                name='otp'
                inputMode='numeric'
                autoComplete='one-time-code'
                maxLength={OTP_LENGTH}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            />

            <Button type='submit' isLoading={isSubmitting}>
                Verify
            </Button>

            <button
                type='button'
                onClick={handleResend}
                disabled={isResending || cooldown.remaining > 0}
                className='text-sm text-blue-600 underline disabled:text-gray-400 disabled:no-underline'
            >
                {cooldown.remaining > 0 ? `Resend code in ${cooldown.remaining}s` : 'Resend code'}
            </button>
        </form>
    )
}