import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { ActivityDot } from '@/components/common/ActivityDot/ActivityDot'
import { ThemeToggle } from '@/components/common/ThemeToggle/ThemeToggle'
import { Button } from '@/components/ui/button/Button'

interface HeaderLink {
    to: string
    label: string
    end?: boolean
    dot?: boolean
    count?: number
}

export function AppHeader({ links }: { links: HeaderLink[] }) {
    const { user, logout } = useAuth()
    const [isOpen, setIsOpen] = useState(false)
    const hasAlert = links.some((link) => link.dot || Boolean(link.count))

    return (
        <header className='border-b border-line bg-surface'>
            <div className='mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6'>
                <span className='mr-auto font-display text-2xl font-thin'>ServFlow</span>

                <button
                    type='button'
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    className='rounded-lg border border-line px-3 py-2 text-sm lg:hidden'
                >
                    Menu{hasAlert && <ActivityDot />}
                </button>

                <nav className={`${isOpen ? 'flex' : 'hidden'} order-last w-full flex-col gap-1 text-sm lg:order-none lg:flex lg:w-auto lg:flex-row`}>
                    {links.map(({ to, label, end, dot, count }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `rounded-lg px-3 py-2 ${isActive ? 'bg-soft font-semibold text-primary' : 'text-muted hover:text-fg'}`
                            }
                        >
                            {label}
                            {dot && <ActivityDot />}
                            {Boolean(count) && (
                                <span className='ml-1 rounded-full bg-red-600 px-1.5 py-0.5 text-xs text-white'>{count}</span>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className='flex items-center gap-3 lg:ml-3 lg:border-l lg:border-line lg:pl-6'>
                    <ThemeToggle />
                    <span className='hidden text-sm text-muted sm:inline'>{user?.name}</span>
                    <Button type='button' variant='secondary' onClick={logout}>Logout</Button>
                </div>
            </div>
        </header>
    )
}