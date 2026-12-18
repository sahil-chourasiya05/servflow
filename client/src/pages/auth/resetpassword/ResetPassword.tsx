import { Navigate, useLocation } from 'react-router-dom'
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm/ResetPasswordForm'
import { FORGOT_PASSWORD_PATH } from '@/constants/routes'

interface ResetPasswordState {
    email?: string
    justSent?: boolean
}

export function ResetPassword() {
    const state = useLocation().state as ResetPasswordState | null

    if (!state?.email) return <Navigate to={FORGOT_PASSWORD_PATH} replace />

    return <ResetPasswordForm email={state.email} justSent={Boolean(state.justSent)} />
}