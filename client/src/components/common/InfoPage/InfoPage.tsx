import type { InfoSection } from '@/constants/legal'

export function InfoPage({ title, sections }: { title: string; sections: InfoSection[] }) {
    return (
        <article className='mx-auto w-full max-w-3xl px-4 py-12 sm:px-6'>
            <h1 className='font-display text-4xl font-bold'>{title}</h1>
            <p className='mt-2 text-sm text-muted'>Last updated: 31 December 2026</p>
            {sections.map(({ heading, body }) => (
                <section key={heading} className='mt-8'>
                    <h2 className='font-display text-xl font-bold'>{heading}</h2>
                    <p className='mt-2 leading-relaxed text-muted'>{body}</p>
                </section>
            ))}
        </article>
    )
}