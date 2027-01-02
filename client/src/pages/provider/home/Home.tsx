import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BackLink } from '@/components/common/BackLink/BackLink'
import { AvailabilityToggle, RequestCard } from '@/components/providerHome'
import { PROVIDER_BIDS_PATH, PROVIDER_EARNINGS_PATH, PROVIDER_ORDERS_PATH } from '@/constants/routes'
import { useAuth, useMyBids, useOrders, useProviderRequests, useSocket } from '@/hooks'
import { setProviderOnlineStatus } from '@/services/userService'
import type { IncomingRequest } from '@/types/request.types'

const TABS = [
    { id: 'all', label: 'All', matches: () => true },
    { id: 'direct', label: 'Sent to you', matches: (r: IncomingRequest) => r.mode === 'direct' },
    { id: 'nearby', label: 'Nearby', matches: (r: IncomingRequest) => r.mode === 'broadcast' },
    { id: 'bid', label: 'Bid sent', matches: (r: IncomingRequest) => Boolean(r.myBid) },
]

const TIPS = [
    'Stay online so you do not miss new requests.',
    'Include your travel fee in the bid price.',
    'Add a short note to tell the client why to choose you.',
]

export function Home() {
    const { user, refreshUser } = useAuth()
    const { isConnected } = useSocket()
    const { requests, isLoading, error, reload } = useProviderRequests()
    const { bids, isLoading: isLoadingBids, error: bidsError } = useMyBids()
    const { orders, isLoading: isLoadingOrders, error: ordersError } = useOrders()
    const [tabId, setTabId] = useState('all')

    if (user?.role !== 'provider') return null

    const handleToggle = async (next: boolean) => {
        await setProviderOnlineStatus(next)
        await refreshUser()
    }

    const tab = TABS.find((item) => item.id === tabId) ?? TABS[0]
    const visible = requests.filter(tab.matches)

    const waitingBids = bids.filter((bid) => bid.outcome === 'waiting').length
    const activeJobs = orders.filter((order) => order.status !== 'completed' && order.status !== 'cancelled').length

    const activity = [
        { to: PROVIDER_BIDS_PATH, label: 'Bids waiting', value: isLoadingBids || bidsError ? '–' : waitingBids },
        { to: PROVIDER_ORDERS_PATH, label: 'Active jobs', value: isLoadingOrders || ordersError ? '–' : activeJobs },
        { to: PROVIDER_EARNINGS_PATH, label: 'Your earnings', value: 'View' },
    ]

    return (
        <div className='flex flex-col gap-6'>
            <BackLink to='/' label='Back to website' />

            <div>
                <h2 className='font-display text-2xl font-bold'>Hello, {user.name.split(' ')[0]}</h2>
                <p className='mt-1 text-sm text-muted'>
                    Live updates: {isConnected ? 'connected' : 'disconnected'}
                </p>
            </div>

            <AvailabilityToggle isOnline={user.isOnline} onToggle={handleToggle} />

            <h3 className='font-display text-lg font-bold'>Incoming requests</h3>

            <div className='flex gap-2 overflow-x-auto p-1 sm:flex-wrap'>
                {TABS.map(({ id, label, matches }) => (
                    <button key={id} type='button' onClick={() => setTabId(id)} aria-pressed={tabId === id}
                        className={`option shrink-0 rounded-full px-4 py-2 ${tabId === id ? 'option-active' : ''}`}>
                        {label}
                        <span className='ml-2 text-xs text-muted'>{requests.filter(matches).length}</span>
                    </button>
                ))}
            </div>

            {isLoading ? (
                <p className='text-sm text-muted'>Loading requests...</p>
            ) : error ? (
                <p role='alert' className='alert-error'>{error}</p>
            ) : visible.length === 0 ? (
                <p className='empty'>
                    {requests.length === 0 ? 'No open requests. Stay online to receive new ones.' : 'No requests in this tab.'}
                </p>
            ) : (
                <div className='grid items-start gap-4 lg:grid-cols-2'>
                    {visible.map((request) => (
                        <RequestCard key={request.requestId} request={request} onBidPlaced={reload} />
                    ))}
                </div>
            )}

            <section className='mt-4 border-t border-line pt-6'>
                <h3 className='font-display text-lg font-bold'>Your activity</h3>
                <div className='mt-3 grid gap-4 sm:grid-cols-3'>
                    {activity.map(({ to, label, value }) => (
                        <Link key={to} to={to} className='card transition hover:border-primary'>
                            <p className='font-display text-3xl font-bold text-primary'>{value}</p>
                            <p className='mt-1 text-sm text-muted'>{label} →</p>
                        </Link>
                    ))}
                </div>
            </section>

            <section className='card bg-soft'>
                <h3 className='font-semibold'>Get more jobs</h3>
                <ul className='mt-2 space-y-1 text-sm text-muted'>
                    {TIPS.map((tip) => <li key={tip}>✓ {tip}</li>)}
                </ul>
            </section>
        </div>
    )
}