import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from '@/components/ui'
import { OTP_LENGTH, OTP_RESEND_COOLDOWN_SECONDS } from '@/constants/otp'
import { LOGIN_PATH } from '@/constants/routes'
import { useCooldown, useToast } from '@/hooks'
import { forgotPassword, resetPassword } from '@/services/authService'
import { MIN_PASSWORD_LENGTH } from '@/utils/validators'
import { AuthAlert, AuthHeader } from '../shared/AuthParts'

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
            <AuthHeader title='Reset password'>Enter the code sent to {email}.</AuthHeader>

            <AuthAlert message={error} />

            <Input
                label='Reset code'
                name='otp'
                inputMode='numeric'
                autoComplete='one-time-code'
                maxLength={OTP_LENGTH}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                className='text-center text-xl tracking-[0.5em]'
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
                className='text-sm font-medium text-primary hover:underline disabled:text-muted disabled:no-underline'
            >
                {cooldown.remaining > 0 ? `Resend code in ${cooldown.remaining}s` : 'Resend code'}
            </button>
        </form>
    )
}