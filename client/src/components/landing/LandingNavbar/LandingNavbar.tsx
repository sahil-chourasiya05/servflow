import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ThemeToggle } from '@/components/common/ThemeToggle/ThemeToggle'
import { NAV_LINKS, PRIMARY_BUTTON, SECONDARY_BUTTON } from '@/constants/landing'
import { LOGIN_PATH, SIGNUP_PATH } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { getHomePath } from '@/utils/roleHome'
import { useGoToSection } from '@/hooks/useGoToSection'

export function LandingNavbar() {
    const [isOpen, setIsOpen] = useState(false)
    const { user, isLoading } = useAuth()
    const goToSection = useGoToSection()

    return (
        <header className='sticky top-0 z-30 border-b border-line bg-surface'>
            <div className='mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6'>
                <Link to='/' className='mr-auto font-display text-2xl font-bold'>ServFlow</Link>
                <button
                    type='button'
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    className='rounded-lg border border-line px-3 py-2 text-sm lg:hidden'
                >
                    Menu
                </button>
                <nav className={`${isOpen ? 'flex' : 'hidden'} order-last w-full flex-col gap-4 text-sm text-muted lg:order-0 lg:flex lg:w-auto lg:flex-row lg:gap-6`}>
                    {NAV_LINKS.map(({ id, label }) => (
                        <button
                            key={id}
                            type='button'
                            onClick={() => { goToSection(id); setIsOpen(false) }}
                            className='cursor-pointer text-left hover:text-fg'
                        >
                            {label}
                        </button>
                    ))}
                </nav>
                <div className='flex w-full items-center gap-3 lg:ml-3 lg:w-auto lg:border-l lg:border-line lg:pl-6'>
                    <ThemeToggle />
                    {isLoading ? (
                        <span aria-hidden='true' className='h-11 w-44' />
                    ) : user ? (
                        <Link to={getHomePath(user.role)} className={PRIMARY_BUTTON}>Dashboard</Link>
                    ) : (
                        <>
                            <Link to={LOGIN_PATH} className={SECONDARY_BUTTON}>Log in</Link>
                            <Link to={SIGNUP_PATH} className={PRIMARY_BUTTON}>Sign up</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}