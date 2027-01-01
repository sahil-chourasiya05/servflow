import type { ReactNode } from 'react'

export function AuthHeader({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className='mb-2'>
            <h1 className='font-display text-3xl font-bold'>{title}</h1>
            <p className='mt-2 text-sm text-muted'>{children}</p>
        </div>
    )
}

export function AuthAlert({ message }: { message: string }) {
    if (!message) return null

    return (
        <p role='alert' className='rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-600'>
            {message}
        </p>
    )
}