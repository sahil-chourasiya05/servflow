import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { BidCard } from '@/components/waitingBids'
import { CLIENT_HOME_PATH, CLIENT_ORDERS_PATH, CLIENT_SUBSCRIPTION_PATH } from '@/constants/routes'
import { useAuth, useRequestBids } from '@/hooks'
import { createPayment, releasePayment, verifyPayment } from '@/services/paymentService'
import { openCheckout } from '@/utils/razorpay'
import { PageHeader } from '@/components/common/PageHeader/PageHeader'

export function WaitingBids() {
    const { requestId = '' } = useParams<{ requestId: string }>()
    const { bids, isLoading, error, reload } = useRequestBids(requestId)

    const [acceptingId, setAcceptingId] = useState<string | null>(null)
    const [acceptError, setAcceptError] = useState('')

    const navigate = useNavigate()
    const { user } = useAuth()

    const hasAccepted = bids.some((bid) => bid.status === 'accepted')

    const handlePay = async (bidId: string) => {
        setAcceptError('')
        setAcceptingId(bidId)

        try {
            const start = await createPayment(bidId)

            if (!('paidOrderId' in start)) {
                const result = await openCheckout(start, {
                    name: user?.name,
                    email: user?.email,
                    contact: user?.phone,
                })

                if (!result) {
                    await releasePayment(start.razorpayOrderId)
                    setAcceptError('Payment cancelled. You can try again.')
                    return
                }

                await verifyPayment(result)
            }

            navigate(CLIENT_ORDERS_PATH)
        } catch (err) {
            setAcceptError(err instanceof Error ? err.message : 'Could not complete the payment')
        } finally {
            setAcceptingId(null)
            reload()
        }
    }

    return (
        <div className='mx-auto flex max-w-3xl flex-col gap-4'>
            <PageHeader title={hasAccepted ? 'Provider selected' : 'Waiting for bids'}>
                {hasAccepted ? 'You accepted a bid for this request.' : 'Offers from providers appear here live. Cheapest first.'}
            </PageHeader>

            {!hasAccepted && bids.some((bid) => bid.platformFee > 0) && (
                <Link to={CLIENT_SUBSCRIPTION_PATH} className='text-sm font-semibold text-primary'>
                    Subscribe and pay ₹0 platform fee
                </Link>
            )}

            {acceptError && (
                <p role='alert' className='alert-error'>
                    {acceptError}
                </p>
            )}

            {isLoading ? (
                <p className='text-sm text-gray-500'>Loading bids...</p>
            ) : error ? (
                <div className='alert-error flex flex-col items-start gap-2'>
                    <p role='alert'>
                        {error}
                    </p>
                    <Button type='button' onClick={reload}>
                        Try again
                    </Button>
                </div>
            ) : bids.length === 0 ? (
                <p className='empty'>
                    No bids yet. Providers have been notified, offers will show up here.
                </p>
            ) : (
                bids.map((bid) => (
                    <BidCard
                        key={bid._id}
                        bid={bid}
                        canAccept={!hasAccepted}
                        isBusy={acceptingId !== null}
                        isAccepting={acceptingId === bid._id}
                        onAccept={handlePay}
                    />
                ))
            )}

            <Link to={CLIENT_HOME_PATH} className='text-sm font-semibold text-primary'>
                Back to home
            </Link>
        </div>
    )
}