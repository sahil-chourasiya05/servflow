import { Link } from 'react-router-dom'
import { CtaLink } from '../CtaLink/CtaLink'
import { useGoToSection } from '@/hooks/useGoToSection'
import { ABOUT_PATH, LOGIN_PATH, PRIVACY_PATH, TERMS_PATH } from '@/constants/routes'

const ITEM = 'cursor-pointer text-left hover:text-fg'
const COLUMN = 'flex flex-col items-start gap-2 text-sm text-muted'

export function Footer() {
    const goToSection = useGoToSection()

    return (
        <footer className='mt-20 border-t border-line'>
            <div className='mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4'>
                <div>
                    <p className='font-display text-xl font-bold'>ServFlow</p>
                    <p className='text-sm text-muted'>Local services marketplace.</p>
                </div>
                <div className={COLUMN}>
                    <p className='font-semibold text-fg'>Company</p>
                    <Link to={ABOUT_PATH} className={ITEM}>About us</Link>
                    <button type='button' onClick={() => goToSection('how')} className={ITEM}>How it works</button>
                    <button type='button' onClick={() => goToSection('faq')} className={ITEM}>FAQ</button>
                </div>
                <div className={COLUMN}>
                    <p className='font-semibold text-fg'>For you</p>
                    <CtaLink role='client' className={ITEM}>Book a service</CtaLink>
                    <CtaLink role='provider' className={ITEM}>Join as a provider</CtaLink>
                    <Link to={LOGIN_PATH} className={ITEM}>Log in</Link>
                </div>
                <div className={COLUMN}>
                    <p className='font-semibold text-fg'>Legal</p>
                    <Link to={TERMS_PATH} className={ITEM}>Terms &amp; Conditions</Link>
                    <Link to={PRIVACY_PATH} className={ITEM}>Privacy Policy</Link>
                </div>
                <p className='text-sm text-muted sm:col-span-2 lg:col-span-4'>© {new Date().getFullYear()} ServFlow</p>
            </div>
        </footer>
    )
}