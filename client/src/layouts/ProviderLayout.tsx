import { Outlet } from 'react-router-dom'
import { PROVIDER_BIDS_PATH, PROVIDER_HOME_PATH, PROVIDER_ORDERS_PATH, PROVIDER_PROFILE_PATH, PROVIDER_EARNINGS_PATH } from '@/constants/routes'
import { useActivityDot } from '@/hooks/useActivityDot'
import { SOCKET_EVENTS } from '@/socket/events'
import { AssistantWidget } from '@/components/assistant/AssistantWidget/AssistantWidget'
import { AppHeader } from '@/components/common'
import { useChatUnread } from '@/hooks'

export function ProviderLayout() {
    const { unreadCount } = useChatUnread()
    const hasNewJobs = useActivityDot(PROVIDER_ORDERS_PATH, SOCKET_EVENTS.BID_ACCEPTED)

    return (
        <div className='min-h-screen bg-page'>
            <AppHeader
                links={[
                    { to: PROVIDER_HOME_PATH, label: 'Home', end: true },
                    { to: PROVIDER_BIDS_PATH, label: 'My bids' },
                    { to: PROVIDER_ORDERS_PATH, label: 'My jobs', dot: hasNewJobs, count: unreadCount },
                    { to: PROVIDER_EARNINGS_PATH, label: 'Earnings' },
                    { to: PROVIDER_PROFILE_PATH, label: 'Profile' },
                ]}
            />
            <main className='mx-auto max-w-6xl p-4 sm:p-6'>
                <Outlet />
            </main>
            <AssistantWidget />
        </div>
    )
}