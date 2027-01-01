import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Input } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { isValidEmail } from '@/utils/validators'
import { ApiRequestError } from '@/services/api'
import { FORGOT_PASSWORD_PATH, VERIFY_EMAIL_PATH } from '@/constants/routes'
import { AuthAlert, AuthHeader } from '../shared/AuthParts'

interface FieldErrors {
    email?: string
    password?: string
}

export function LoginForm() {
    const { login } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
    const [submitError, setSubmitError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const validate = (): FieldErrors => {
        const errors: FieldErrors = {}
        if (!isValidEmail(email)) errors.email = 'Enter a valid email address'
        if (!password) errors.password = 'Password is required'
        return errors
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSubmitError('')

        const errors = validate()
        setFieldErrors(errors)
        if (Object.keys(errors).length > 0) return

        setIsSubmitting(true)
        try {
            await login({ email: email.trim(), password })
        } catch (err) {
            if (err instanceof ApiRequestError && err.code === 'EMAIL_NOT_VERIFIED') {
                navigate(VERIFY_EMAIL_PATH, { state: { email: email.trim() } })
                return
            }
            setSubmitError(err instanceof Error ? err.message : 'Login failed')
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-4'>
            <AuthHeader title='Welcome back'>Log in to manage your bookings.</AuthHeader>

            <AuthAlert message={submitError} />

            <Input
                label='Email'
                name='email'
                type='email'
                autoComplete='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={fieldErrors.email}
            />

            <Input
                label='Password'
                name='password'
                type='password'
                autoComplete='current-password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={fieldErrors.password}
            />

            <Link to={FORGOT_PASSWORD_PATH} className='self-end text-sm font-medium text-primary hover:underline'>
                Forgot password?
            </Link>

            <Button type='submit' isLoading={isSubmitting}>
                Log in
            </Button>

            <p className='text-center text-sm text-muted'>
                New to ServFlow?{' '}
                <Link to='/signup' className='font-medium text-primary hover:underline'>
                    Sign up
                </Link>
            </p>
        </form>
    )
}