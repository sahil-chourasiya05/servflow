import { Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Link } from 'react-router-dom'
import {
    CLIENT_HOME_PATH,
    CLIENT_ORDERS_PATH,
    CLIENT_PROFILE_PATH,
    CLIENT_REQUESTS_PATH,
    CLIENT_SUBSCRIPTION_PATH
} from '@/constants/routes'
import { useAwaitingConfirmation, useChatUnread } from '@/hooks'
import { ActivityDot } from '@/components/common/ActivityDot/ActivityDot'
import { useActivityDot } from '@/hooks/useActivityDot'
import { SOCKET_EVENTS } from '@/socket/events'
import { AssistantWidget } from '@/components/assistant/AssistantWidget/AssistantWidget'

export function ClientLayout() {
    const { user, logout } = useAuth()
    const { unreadCount } = useChatUnread()
    const hasNewBids = useActivityDot(CLIENT_REQUESTS_PATH, SOCKET_EVENTS.NEW_BID)
    const needsConfirmation = useAwaitingConfirmation()

    return (
        <div className='min-h-screen bg-gray-50'>
            <header className='flex items-center justify-between bg-white px-6 py-3 shadow'>
                <span className='font-bold'>ServFlow</span>
                <nav className='flex items-center gap-4 text-sm'>
                    <Link to={CLIENT_HOME_PATH}>Home</Link>
                    <Link to={CLIENT_REQUESTS_PATH}>My requests{hasNewBids && <ActivityDot />}</Link>
                    <Link to={CLIENT_ORDERS_PATH}>My orders
                        {needsConfirmation && <ActivityDot />}
                        {unreadCount > 0 && (
                            <span className='ml-1 rounded-full bg-red-600 px-1.5 py-0.5 text-xs text-white'>
                                {unreadCount}
                            </span>
                        )}
                    </Link>
                    <Link to={CLIENT_SUBSCRIPTION_PATH}>Subscription</Link>
                    <Link to={CLIENT_PROFILE_PATH}>Profile</Link>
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