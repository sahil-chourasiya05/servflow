import { Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Link } from 'react-router-dom'
import { PROVIDER_BIDS_PATH, PROVIDER_HOME_PATH, PROVIDER_ORDERS_PATH, PROVIDER_PROFILE_PATH, PROVIDER_EARNINGS_PATH } from '@/constants/routes'
import { ActivityDot } from '@/components/common/ActivityDot/ActivityDot'
import { useActivityDot } from '@/hooks/useActivityDot'
import { SOCKET_EVENTS } from '@/socket/events'
import { AssistantWidget } from '@/components/assistant/AssistantWidget/AssistantWidget'

export function ProviderLayout() {
    const { user, logout } = useAuth()
    const hasNewJobs = useActivityDot(PROVIDER_ORDERS_PATH, SOCKET_EVENTS.BID_ACCEPTED)

    return (
        <div className='min-h-screen bg-gray-50'>
            <header className='flex items-center justify-between bg-white px-6 py-3 shadow'>
                <span className='font-bold'>ServFlow</span>
                <nav className='flex items-center gap-4 text-sm'>
                    <Link to={PROVIDER_HOME_PATH}>Home</Link>
                    <Link to={PROVIDER_BIDS_PATH}>My bids</Link>
                    <Link to={PROVIDER_ORDERS_PATH}>My jobs{hasNewJobs && <ActivityDot />}</Link>
                    <Link to={PROVIDER_EARNINGS_PATH}>Earnings</Link>
                    <Link to={PROVIDER_PROFILE_PATH}>Profile</Link>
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
            <AssistantWidget />
        </div>
    )
}