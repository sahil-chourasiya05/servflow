import { Link } from 'react-router-dom'
import { LandingImage } from '../LandingImage/LandingImage'
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from '@/constants/landing'
import { SIGNUP_PATH } from '@/constants/routes'

export function Hero() {
    return (
        <section className='mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-14'>
            <div className='flex flex-col items-start gap-6'>
                <h1 data-hero className='font-display text-4xl font-bold leading-tight sm:text-5xl'>
                    Local services, booked with clarity.
                </h1>
                <p data-hero className='max-w-md text-lg text-muted'>
                    Post what you need, compare bids from nearby providers, and pay only when you choose one.
                </p>
                <div data-hero className='flex flex-wrap gap-3'>
                    <Link to={SIGNUP_PATH} className={PRIMARY_BUTTON}>Book a service</Link>
                    <Link to={SIGNUP_PATH} className={SECONDARY_BUTTON}>Join as a provider</Link>
                </div>
            </div>

            <div data-hero className='flex flex-col'>
                <LandingImage src='/images/hero.jpeg' alt='Electrician working in a home' />
                <div className='mt-5 rounded-2xl border border-line bg-surface p-4'>
                    <p className='text-xs text-muted'>Example request</p>
                    <h2 className='font-display font-bold'>Ceiling fan not working</h2>
                    <div className='mt-3 grid grid-cols-2 gap-3 text-sm'>
                        <div className='rounded-lg bg-soft p-3'>
                            <div className='flex justify-between'><span>Provider A</span><strong>₹350</strong></div>
                            <span className='text-xs text-muted'>Today, 4:00 PM</span>
                        </div>
                        <div className='rounded-lg border border-line p-3'>
                            <div className='flex justify-between'><span>Provider B</span><strong>₹300</strong></div>
                            <span className='text-xs text-muted'>Tomorrow, 10:00 AM</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}