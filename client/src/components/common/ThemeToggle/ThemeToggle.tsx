import { useState } from 'react'

export function ThemeToggle() {
    const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))

    const toggle = () => {
        const next = !isDark
        document.documentElement.classList.toggle('dark', next)
        try {
            localStorage.setItem('servflow-theme', next ? 'dark' : 'light')
        } catch {
            // storage blocked
        }
        setIsDark(next)
    }

    return (
        <button
            type='button'
            onClick={toggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className='rounded-lg border border-line px-3 py-2 text-sm text-fg hover:bg-soft'
        >
            {isDark ? '☀' : '☾'}
        </button>
    )
}