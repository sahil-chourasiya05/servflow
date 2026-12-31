import { Outlet } from 'react-router-dom'
import {
    CLIENT_HOME_PATH,
    CLIENT_ORDERS_PATH,
    CLIENT_PROFILE_PATH,
    CLIENT_REQUESTS_PATH,
    CLIENT_SUBSCRIPTION_PATH
} from '@/constants/routes'
import { useAwaitingConfirmation, useChatUnread } from '@/hooks'
import { useActivityDot } from '@/hooks/useActivityDot'
import { SOCKET_EVENTS } from '@/socket/events'
import { AssistantWidget } from '@/components/assistant/AssistantWidget/AssistantWidget'
import { AppHeader } from '@/components/common'

export function ClientLayout() {
    const { unreadCount } = useChatUnread()
    const hasNewBids = useActivityDot(CLIENT_REQUESTS_PATH, SOCKET_EVENTS.NEW_BID)
    const needsConfirmation = useAwaitingConfirmation()

    return (
        <div className='min-h-screen bg-page'>
            <AppHeader
                links={[
                    { to: CLIENT_HOME_PATH, label: 'Home', end: true },
                    { to: CLIENT_REQUESTS_PATH, label: 'My requests', dot: hasNewBids },
                    { to: CLIENT_ORDERS_PATH, label: 'My orders', dot: needsConfirmation, count: unreadCount },
                    { to: CLIENT_SUBSCRIPTION_PATH, label: 'Subscription' },
                    { to: CLIENT_PROFILE_PATH, label: 'Profile' },
                ]}
            />
            <main className='mx-auto max-w-6xl p-4 sm:p-6'>
                <Outlet />
            </main>
            <AssistantWidget />
        </div>
    )
}