import { CARD, REASONS, SECTION, SECTION_TITLE } from '@/constants/landing'

export function WhyChoose() {
    return (
        <section className={SECTION}>
            <h2 className={`${SECTION_TITLE} mb-8`}>Why choose ServFlow?</h2>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                {REASONS.map(({ title, text }) => (
                    <div key={title} data-reveal className={CARD}>
                        <h3 className='font-semibold'>{title}</h3>
                        <p className='mt-1 text-sm text-muted'>{text}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}