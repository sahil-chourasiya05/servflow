import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Input } from '@/components/ui'
import { LOGIN_PATH, RESET_PASSWORD_PATH } from '@/constants/routes'
import { forgotPassword } from '@/services/authService'
import { isValidEmail } from '@/utils/validators'

export function ForgotPasswordForm() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')

        if (!isValidEmail(email)) {
            setError('Enter a valid email address')
            return
        }

        setIsSubmitting(true)
        try {
            await forgotPassword(email.trim())
            navigate(RESET_PASSWORD_PATH, { state: { email: email.trim(), justSent: true } })
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not send the reset code')
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-4'>
            <div className='text-center'>
                <h2 className='text-lg font-semibold'>Forgot your password?</h2>
                <p className='mt-1 text-sm text-gray-600'>
                    Enter your email and we will send you a code to reset it.
                </p>
            </div>

            {error && (
                <p role='alert' className='rounded bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {error}
                </p>
            )}

            <Input
                label='Email'
                name='email'
                type='email'
                autoComplete='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <Button type='submit' isLoading={isSubmitting}>
                Send code
            </Button>

            <Link to={LOGIN_PATH} className='text-center text-sm text-blue-600 underline'>
                Back to login
            </Link>
        </form>
    )
}