import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Input } from '@/components/ui'
import { LOGIN_PATH, RESET_PASSWORD_PATH } from '@/constants/routes'
import { forgotPassword } from '@/services/authService'
import { isValidEmail } from '@/utils/validators'
import { AuthAlert, AuthHeader } from '../shared/AuthParts'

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
            <AuthHeader title='Forgot password?'>We will email you a code to reset it.</AuthHeader>

            <AuthAlert message={error} />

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

            <Link to={LOGIN_PATH} className='text-center text-sm font-medium text-primary hover:underline'>
                Back to login
            </Link>
        </form>
    )
}