import type { ReactNode } from 'react'

export function FormStep({ step, title, children }: { step: number; title: string; children: ReactNode }) {
    return (
        <section className='card flex flex-col gap-4 sm:p-6'>
            <h2 className='flex items-center gap-3 font-display text-lg font-bold'>
                <span className='flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm text-primary'>{step}</span>
                {title}
            </h2>
            {children}
        </section>
    )
}