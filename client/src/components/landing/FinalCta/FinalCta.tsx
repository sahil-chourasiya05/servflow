import { SECTION, SECTION_TITLE } from '@/constants/landing'
import { CtaLink } from '../CtaLink/CtaLink'

export function FinalCta() {
    return (
        <section data-reveal className={SECTION}>
            <div className='flex flex-col items-center gap-5 rounded-3xl bg-primary px-6 py-14 text-center text-on-primary'>
                <h2 className={SECTION_TITLE}>Need something fixed today?</h2>
                <p>Create your account and post your first request.</p>
                <CtaLink role='client' className={'rounded-lg bg-on-primary px-6 py-3 text-sm font-semibold text-primary'}>Get started</CtaLink>
            </div>
        </section >
    )
}