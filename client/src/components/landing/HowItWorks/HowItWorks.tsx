import { CARD, SECTION, SECTION_TITLE, STEPS } from '@/constants/landing'

export function HowItWorks() {
    return (
        <section id='how' className={SECTION}>
            <h2 className={`${SECTION_TITLE} mb-8`}>How ServFlow works</h2>
            <ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                {STEPS.map(({ title, text }, index) => (
                    <li key={title} data-reveal className={CARD}>
                        <span className='font-display text-lg font-bold text-primary'>{index + 1}</span>
                        <h3 className='mt-2 font-semibold'>{title}</h3>
                        <p className='mt-1 text-sm text-muted'>{text}</p>
                    </li>
                ))}
            </ol>
        </section>
    )
}