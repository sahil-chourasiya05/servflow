import { Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Link } from 'react-router-dom'
import { CLIENT_HOME_PATH, CLIENT_ORDERS_PATH, CLIENT_REQUESTS_PATH } from '@/constants/routes'

export function ClientLayout() {
    const { user, logout } = useAuth()

    return (
        <div className='min-h-screen bg-gray-50'>
            <header className='flex items-center justify-between bg-white px-6 py-3 shadow'>
                <span className='font-bold'>ServFlow</span>
                <nav className='flex items-center gap-4 text-sm'>
                    <Link to={CLIENT_HOME_PATH}>Home</Link>
                    <Link to={CLIENT_REQUESTS_PATH}>My requests</Link>
                    <Link to={CLIENT_ORDERS_PATH}>My orders</Link>
                </nav>
                <div className='flex items-center gap-4'>
                    <span className='text-sm text-gray-600'>{user?.name}</span>
                    <button
                        onClick={logout}
                        className='rounded bg-gray-900 px-3 py-1 text-sm text-white'
                    >
                        Logout
                    </button>
                </div>
            </header>
            <main className='p-6'>
                <Outlet />
            </main>
        </div>
    )
}