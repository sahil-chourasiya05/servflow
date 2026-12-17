import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'
import { CLIENT_HOME_PATH } from '@/constants/routes'
import { useMyRequests } from '@/hooks'
import { cancelRequest } from '@/services/requestService'
import { MyRequestCard } from '../MyRequestCard/MyRequestCard'

export function MyRequestList() {
    const { requests, isLoading, error, reload } = useMyRequests()
    const [cancellingId, setCancellingId] = useState<string | null>(null)
    const [actionError, setActionError] = useState('')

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
        <div className='mx-auto flex max-w-xl flex-col gap-4'>
            <h2 className='text-lg font-semibold'>My requests</h2>

            {actionError && (
                <p role='alert' className='rounded bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {actionError}
                </p>
            )}

            {isLoading ? (
                <p className='text-sm text-gray-500'>Loading...</p>
            ) : error ? (
                <div className='flex flex-col items-start gap-2 rounded bg-red-50 px-3 py-2'>
                    <p role='alert' className='text-sm text-red-700'>
                        {error}
                    </p>
                    <Button type='button' onClick={reload}>
                        Try again
                    </Button>
                </div>
            ) : requests.length === 0 ? (
                <p className='rounded bg-gray-50 px-3 py-2 text-sm text-gray-500'>
                    No requests yet.{' '}
                    <Link to={CLIENT_HOME_PATH} className='text-blue-600 underline'>
                        Request a service
                    </Link>
                </p>
            ) : (
                requests.map((request) => (
                    <MyRequestCard
                        key={request._id}
                        request={request}
                        isCancelling={cancellingId === request._id}
                        onCancel={handleCancel}
                    />
                ))
            )}
        </div>
    )
}