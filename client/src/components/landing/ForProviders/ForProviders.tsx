import { Link } from 'react-router-dom'
import { LandingImage } from '../LandingImage/LandingImage'
import { PRIMARY_BUTTON, PROVIDER_POINTS, SECTION, SECTION_TITLE } from '@/constants/landing'
import { SIGNUP_PATH } from '@/constants/routes'

export function ForProviders() {
    return (
        <section id='providers' data-reveal className={SECTION}>
            <div className='grid items-center gap-8 rounded-3xl bg-soft p-6 sm:p-10 lg:grid-cols-2'>
                <div className='flex flex-col items-start gap-4'>
                    <h2 className={SECTION_TITLE}>For service providers</h2>
                    <p className='text-muted'>Go online when you are free, bid on nearby requests and track your earnings.</p>
                    <ul className='list-disc space-y-2 pl-5'>
                        {PROVIDER_POINTS.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    <Link to={SIGNUP_PATH} className={PRIMARY_BUTTON}>Join as a provider</Link>
                </div>
                <LandingImage src='/images/provider.jpeg' alt='Service provider with tools' />
            </div>
        </section>
    )
}