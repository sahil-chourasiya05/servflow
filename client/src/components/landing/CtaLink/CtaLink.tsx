import { useRef, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { getHomePath } from '@/utils/roleHome'
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from '@/constants/landing'
import { SIGNUP_PATH } from '@/constants/routes'

interface CtaLinkProps {
    role: 'client' | 'provider'
    className: string
    children: ReactNode
}

export function CtaLink({ role, className, children }: CtaLinkProps) {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const dialog = useRef<HTMLDialogElement>(null)

    if (!user || user.role === role) {
        return (
            <Link to={user ? getHomePath(user.role) : SIGNUP_PATH} className={className}>
                {children}
            </Link>
        )
    }

    const switchAccount = async () => {
        await logout()
        navigate(SIGNUP_PATH)
    }

    return (
        <>
            <button type='button' onClick={() => dialog.current?.showModal()} className={`cursor-pointer ${className}`}>
                {children}
            </button>
            <dialog
                ref={dialog}
                className='m-auto w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-line bg-surface p-6 text-left text-fg backdrop:bg-black/50'
            >
                <h2 className='font-display text-xl font-bold'>You are already logged in</h2>
                <p className='mt-2 text-sm text-muted'>
                    You are using a {user.role} account. To continue as a {role}, log out and sign up with a different email.
                </p>
                <div className='mt-6 flex justify-end gap-3'>
                    <button type='button' onClick={() => dialog.current?.close()} className={SECONDARY_BUTTON}>Cancel</button>
                    <button type='button' onClick={switchAccount} className={PRIMARY_BUTTON}>Log out</button>
                </div>
            </dialog>
        </>
    )
}