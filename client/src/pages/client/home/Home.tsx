import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CategoryGroups, CategorySearch } from '@/components/clientHome'
import { BackLink } from '@/components/common/BackLink/BackLink'
import { CATEGORY_GROUPS, type CategoryGroupId } from '@/constants/categories'
import { CLIENT_ORDERS_PATH, CLIENT_REQUESTS_PATH, CLIENT_SUBSCRIPTION_PATH } from '@/constants/routes'
import { useMyRequests, useOrders } from '@/hooks'

const STEPS = [
    { title: 'Post your request', text: 'Pick a service, describe the problem and choose a time.' },
    { title: 'Compare bids', text: 'See prices and ratings from providers near you.' },
    { title: 'Book and pay', text: 'Accept the bid you like and pay securely.' },
    { title: 'Share the start code', text: 'Give it to the provider only when they arrive.' },
]

const SAFETY_TIPS = [
    'Keep all conversation in the ServFlow chat.',
    'Never share the start code before the provider reaches you.',
    'You can cancel for a refund before work starts.',
]

export function Home() {
    const [tab, setTab] = useState<CategoryGroupId | 'all'>('all')
    const { requests, isLoading: isLoadingRequests, error: requestsError } = useMyRequests()
    const { orders, isLoading: isLoadingOrders, error: ordersError } = useOrders()

    const openRequests = requests.filter((request) => request.status === 'open').length
    const activeOrders = orders.filter((order) => order.status !== 'completed' && order.status !== 'cancelled').length

    const activity = [
        { to: CLIENT_REQUESTS_PATH, label: 'Open requests', value: isLoadingRequests || requestsError ? '–' : openRequests },
        { to: CLIENT_ORDERS_PATH, label: 'Active orders', value: isLoadingOrders || ordersError ? '–' : activeOrders },
        { to: CLIENT_SUBSCRIPTION_PATH, label: 'Pay ₹0 platform fee', value: 'Plans' },
    ]

    return (
        <div className='flex flex-col gap-6'>
            <BackLink to='/' label='Back to website' />

            <div>
                <h2 className='font-display text-2xl font-bold'>What do you need help with?</h2>
                <p className='mt-1 text-sm text-muted'>Choose a service to find providers near you.</p>
            </div>

            <CategorySearch>
                <div className='flex gap-2 overflow-x-auto p-1 sm:flex-wrap'>
                    {[{ id: 'all' as const, label: 'All' }, ...CATEGORY_GROUPS].map(({ id, label }) => (
                        <button key={id} type='button' onClick={() => setTab(id)} aria-pressed={tab === id}
                            className={`option shrink-0 rounded-full px-4 py-2 ${tab === id ? 'option-active' : ''}`}>
                            {label}
                        </button>
                    ))}
                </div>
                <CategoryGroups groupId={tab === 'all' ? undefined : tab} />
            </CategorySearch>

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

            <section>
                <h3 className='font-display text-lg font-bold'>How booking works</h3>
                <ol className='mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                    {STEPS.map(({ title, text }, index) => (
                        <li key={title} className='card'>
                            <span className='flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary'>{index + 1}</span>
                            <p className='mt-3 font-semibold'>{title}</p>
                            <p className='mt-1 text-sm text-muted'>{text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className='card bg-soft'>
                <h3 className='font-semibold'>Stay safe</h3>
                <ul className='mt-2 space-y-1 text-sm text-muted'>
                    {SAFETY_TIPS.map((tip) => <li key={tip}>✓ {tip}</li>)}
                </ul>
            </section>
        </div>
    )
}