import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from '@/components/ui'
import { OTP_LENGTH, OTP_RESEND_COOLDOWN_SECONDS } from '@/constants/otp'
import { LOGIN_PATH } from '@/constants/routes'
import { useCooldown, useToast } from '@/hooks'
import { forgotPassword, resetPassword } from '@/services/authService'
import { MIN_PASSWORD_LENGTH } from '@/utils/validators'

interface ResetPasswordFormProps {
    email: string
    justSent: boolean
}

export function ResetPasswordForm({ email, justSent }: ResetPasswordFormProps) {
    const navigate = useNavigate()
    const { showToast } = useToast()
    const cooldown = useCooldown(OTP_RESEND_COOLDOWN_SECONDS, justSent)

    const [otp, setOtp] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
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
        if (password.length < MIN_PASSWORD_LENGTH) {
            setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`)
            return
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        setIsSubmitting(true)
        try {
            await resetPassword(email, otp, password)
            showToast('Password updated. Please log in.', 'success')
            navigate(LOGIN_PATH, { replace: true })
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not reset your password')
            setIsSubmitting(false)
        }
    }

    const handleResend = async () => {
        setError('')
        setIsResending(true)

        try {
            await forgotPassword(email)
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
                <h2 className='text-lg font-semibold'>Reset your password</h2>
                <p className='mt-1 text-sm text-gray-600'>
                    Enter the code sent to <span className='font-medium'>{email}</span>
                </p>
            </div>

            {error && (
                <p role='alert' className='rounded bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {error}
                </p>
            )}

            <Input
                label='Reset code'
                name='otp'
                inputMode='numeric'
                autoComplete='one-time-code'
                maxLength={OTP_LENGTH}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            />
            <Input
                label='New password'
                name='password'
                type='password'
                autoComplete='new-password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <Input
                label='Confirm new password'
                name='confirmPassword'
                type='password'
                autoComplete='new-password'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <Button type='submit' isLoading={isSubmitting}>
                Reset password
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