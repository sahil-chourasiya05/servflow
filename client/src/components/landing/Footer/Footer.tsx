import { NAV_LINKS } from '@/constants/landing'
import { scrollToSection } from '@/utils/scrollToSection'

export function Footer() {
    return (
        <footer className='mt-20 border-t border-line'>
            <div className='mx-auto flex max-w-6xl flex-wrap justify-between gap-6 px-4 py-10 sm:px-6'>
                <div>
                    <p className='font-display text-xl font-bold'>ServFlow</p>
                    <p className='text-sm text-muted'>Local services marketplace.</p>
                </div>
                <nav className='flex flex-wrap gap-6 text-sm text-muted'>
                    {NAV_LINKS.map(({ id, label }) => (
                        <button key={id} type='button' onClick={() => scrollToSection(id)} className='cursor-pointer hover:text-fg'>
                            {label}
                        </button>
                    ))}
                </nav>
                <p className='w-full text-sm text-muted'>© {new Date().getFullYear()} ServFlow</p>
            </div>
        </footer>
    )
}