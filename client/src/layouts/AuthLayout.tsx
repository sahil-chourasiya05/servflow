import { Outlet } from 'react-router-dom'
import { ThemeToggle } from '@/components/common/ThemeToggle/ThemeToggle'

export function AuthLayout() {
    return (
        <div className='relative flex min-h-screen items-center justify-center bg-page p-4'>
            <div className='absolute right-4 top-4'><ThemeToggle /></div>
            <div className='w-full max-w-md rounded-2xl border border-line bg-surface p-6'>
                <h1 className='mb-6 text-center font-display text-2xl font-bold'>ServFlow</h1>
                <Outlet />
            </div>
        </div>
    )
}