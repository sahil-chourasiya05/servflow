import type { ReactNode } from 'react'

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
    return (
        <div>
            <h1 className='font-display text-2xl font-bold'>{title}</h1>
            {children && <p className='mt-1 text-sm text-muted'>{children}</p>}
        </div>
    )
}