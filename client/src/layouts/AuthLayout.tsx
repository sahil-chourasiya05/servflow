import { Link, Outlet, useLocation } from 'react-router-dom'
import { ThemeToggle } from '@/components/common/ThemeToggle/ThemeToggle'
import { SIGNUP_PATH } from '@/constants/routes'

const POINTS = [
    'Compare bids from nearby providers',
    'Work starts only with your OTP',
    'Clear pricing before you pay',
]

export function AuthLayout() {
    const isSignup = useLocation().pathname === SIGNUP_PATH

    return (
        <div className='grid min-h-screen bg-surface lg:grid-cols-[5fr_7fr]'>
            <aside className='sticky top-0 hidden h-screen overflow-hidden lg:block'>
                <img src='/images/hero.jpeg' alt='' className='absolute inset-0 h-full w-full object-cover' />
                <div className='absolute inset-0 bg-slate-950/70' />
                <div className='relative flex h-full flex-col justify-between p-12 text-white'>
                    <Link to='/' className='font-display text-2xl font-bold'>ServFlow</Link>
                    <div>
                        <h2 className='font-display text-3xl font-bold leading-snug'>Local services, booked with clarity.</h2>
                        <ul className='mt-6 space-y-3 text-slate-200'>
                            {POINTS.map((point) => (
                                <li key={point} className='flex gap-3'><span aria-hidden='true'>✓</span>{point}</li>
                            ))}
                        </ul>
                    </div>
                    <p className='text-sm text-slate-300'>Demo project. Payments run in test mode.</p>
                </div>
            </aside>

            <img
                src='/images/hero.jpeg'
                alt=''
                aria-hidden='true'
                className='pointer-events-none fixed inset-0 h-full w-full object-cover brightness-20 opacity-30 lg:hidden'
            />

            <div className='relative flex flex-col px-4 py-4 sm:px-8'>
                <div className='flex items-center justify-between'>
                    <Link to='/' className='text-sm text-muted hover:text-fg'>← Back to home</Link>
                    <ThemeToggle />
                </div>
                <main className={`m-auto w-full py-8 ${isSignup ? 'max-w-xl' : 'max-w-sm'}`}>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}