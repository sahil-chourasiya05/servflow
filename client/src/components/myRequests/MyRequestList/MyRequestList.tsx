import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BackLink } from '@/components/common/BackLink/BackLink'
import { PageHeader } from '@/components/common/PageHeader/PageHeader'
import { Button } from '@/components/ui'
import { CLIENT_HOME_PATH } from '@/constants/routes'
import { useMyRequests } from '@/hooks'
import { cancelRequest } from '@/services/requestService'
import type { RequestStatus } from '@/types/request.types'
import { MyRequestCard } from '../MyRequestCard/MyRequestCard'

const TABS: { id: RequestStatus | 'all'; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'open', label: 'Open' },
    { id: 'closed', label: 'Provider selected' },
    { id: 'expired', label: 'Expired' },
    { id: 'cancelled', label: 'Cancelled' },
]

export function MyRequestList() {
    const { requests, isLoading, error, reload } = useMyRequests()
    const [tab, setTab] = useState<RequestStatus | 'all'>('all')
    const [cancellingId, setCancellingId] = useState<string | null>(null)
    const [actionError, setActionError] = useState('')

    const visible = requests.filter((request) => tab === 'all' || request.status === tab)

    const handleCancel = async (requestId: string) => {
        setActionError('')
        setCancellingId(requestId)

        try {
            await cancelRequest(requestId)
        } catch (err) {
            setActionError(err instanceof Error ? err.message : 'Could not cancel the request')
        } finally {
            setCancellingId(null)
            reload()
        }
    }

    return (
        <div className='flex flex-col gap-6'>
            <BackLink to={CLIENT_HOME_PATH} label='Back to home' />

            <div className='flex flex-wrap items-end justify-between gap-3'>
                <PageHeader title='My requests'>Track your requests and compare bids.</PageHeader>
                <Link to={CLIENT_HOME_PATH} className='btn-primary'>+ New request</Link>
            </div>

            <div className='flex gap-2 overflow-x-auto p-1 sm:flex-wrap'>
                {TABS.map(({ id, label }) => (
                    <button key={id} type='button' onClick={() => setTab(id)} aria-pressed={tab === id}
                        className={`option shrink-0 rounded-full px-4 py-2 ${tab === id ? 'option-active' : ''}`}>
                        {label}
                        <span className='ml-2 text-xs text-muted'>
                            {requests.filter((request) => id === 'all' || request.status === id).length}
                        </span>
                    </button>
                ))}
            </div>

            {actionError && <p role='alert' className='alert-error'>{actionError}</p>}

            {isLoading ? (
                <p className='text-sm text-muted'>Loading...</p>
            ) : error ? (
                <div className='alert-error flex flex-col items-start gap-2'>
                    <p role='alert'>{error}</p>
                    <Button type='button' onClick={reload}>Try again</Button>
                </div>
            ) : visible.length === 0 ? (
                <p className='empty'>
                    {requests.length === 0 ? 'No requests yet. ' : 'No requests in this tab. '}
                    <Link to={CLIENT_HOME_PATH} className='font-semibold text-primary'>Request a service</Link>
                </p>
            ) : (
                <div className='grid gap-4 lg:grid-cols-2'>
                    {visible.map((request) => (
                        <MyRequestCard
                            key={request._id}
                            request={request}
                            isCancelling={cancellingId === request._id}
                            onCancel={handleCancel}
                        />
                    ))}
                </div>
            )}

            <section className='card bg-soft'>
                <h3 className='font-semibold'>Get better bids</h3>
                <ul className='mt-2 space-y-1 text-sm text-muted'>
                    <li>✓ Describe the problem clearly, with the brand or size if you know it.</li>
                    <li>✓ Add a photo so providers can quote more accurately.</li>
                    <li>✓ Check ratings along with the price before accepting.</li>
                </ul>
            </section>
        </div>
    )
}