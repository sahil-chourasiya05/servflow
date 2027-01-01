import { Link } from 'react-router-dom'
import { getCategoryLabel } from '@/constants/categories'
import { CLIENT_HOME_PATH, getRequestBidsPath } from '@/constants/routes'
import type { ServiceRequest } from '@/types/request.types'

export function RequestSent({ request }: { request: ServiceRequest }) {
    const count = request.targetProviders.length
    const audience = request.mode === 'direct' ? 'selected' : 'nearby'

    return (
        <div className='card mx-auto max-w-xl text-center'>
            <h2 className='text-lg font-semibold'>Request sent</h2>
            <p className='mt-2 text-sm text-gray-600'>
                Your {getCategoryLabel(request.category).toLowerCase()} request was sent to {count}{' '}
                {audience} {count === 1 ? 'provider' : 'providers'}.
            </p>
            <p className='mt-1 text-xs text-gray-500'>
                Open until{' '}
                {new Date(request.expiresAt).toLocaleString([], {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                })}
            </p>
            <div className='mt-4 flex justify-center gap-3'>
                <Link
                    to={getRequestBidsPath(request._id)}
                    className='btn-primary'
                >
                    View bids
                </Link>
                <Link
                    to={CLIENT_HOME_PATH}
                    className='btn-secondary'
                >
                    Back to home
                </Link>
            </div>
        </div>
    )
}