import { Navigate, useLocation } from 'react-router-dom'
import { VerifyEmailForm } from '@/components/auth/VerifyEmailForm/VerifyEmailForm'
import { LOGIN_PATH } from '@/constants/routes'

interface VerifyEmailState {
    email?: string
    justSent?: boolean
}

export function VerifyEmail() {
    const state = useLocation().state as VerifyEmailState | null

    if (!state?.email) return <Navigate to={LOGIN_PATH} replace />

    return <VerifyEmailForm email={state.email} justSent={Boolean(state.justSent)} />
}