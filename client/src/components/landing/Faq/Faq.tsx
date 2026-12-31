import { FAQS, SECTION, SECTION_TITLE } from '@/constants/landing'

export function Faq() {
    return (
        <section id='faq' data-reveal className={SECTION}>
            <div className='mx-auto max-w-3xl'>
                <h2 className={`${SECTION_TITLE} mb-8`}>Frequently asked questions</h2>
                <div className='space-y-3'>
                    {FAQS.map(({ q, a }) => (
                        <details key={q} className='rounded-xl border border-line bg-surface px-5 py-4'>
                            <summary className='cursor-pointer font-semibold'>{q}</summary>
                            <p className='mt-3 text-muted'>{a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}