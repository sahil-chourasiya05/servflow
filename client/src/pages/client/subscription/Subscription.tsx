import { useCallback, useEffect, useState } from 'react'
import { Button } from '@/components/ui'
import { useAuth } from '@/hooks'
import {
    createSubscriptionOrder,
    getSubscription,
    verifySubscription,
    type PlanId,
    type SubscriptionInfo,
} from '@/services/subscriptionService'
import { openCheckout } from '@/utils/razorpay'
import { PurchasedBadge } from '@/components/common/PurchasedBadge/PurchasedBadge'

export function Subscription() {
    const { user } = useAuth()
    const [info, setInfo] = useState<SubscriptionInfo | null>(null)
    const [payingPlan, setPayingPlan] = useState<PlanId | null>(null)
    const [error, setError] = useState('')

    const load = useCallback(
        () =>
            getSubscription()
                .then(setInfo)
                .catch((err) => setError(err instanceof Error ? err.message : 'Could not load plans')),
        []
    )

    useEffect(() => {
        load()
    }, [load])

    const handleBuy = async (plan: PlanId) => {
        setError('')
        setPayingPlan(plan)

        try {
            const start = await createSubscriptionOrder(plan)

            if (!('activated' in start)) {
                const result = await openCheckout(
                    start,
                    { name: user?.name, email: user?.email, contact: user?.phone },
                    'ServFlow subscription'
                )
                if (!result) {
                    setError('Payment cancelled. You can try again.')
                    return
                }
                await verifySubscription(result)
            }

            await load()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not complete the payment')
        } finally {
            setPayingPlan(null)
        }
    }

    return (
        <div className='mx-auto flex max-w-xl flex-col gap-4'>
            <div>
                <h2 className='text-lg font-semibold'>Subscription</h2>
                <p className='text-sm text-gray-500'>Pay ₹0 platform fee while your plan is active.</p>
            </div>

            {error && (
                <p role='alert' className='rounded bg-red-50 px-3 py-2 text-sm text-red-700'>{error}</p>
            )}

            {info?.isActive && info.expiresAt && (
                <p className='rounded bg-green-50 px-3 py-2 text-sm text-green-700'>
                    Active till {new Date(info.expiresAt).toLocaleDateString()}. Buying again extends it.
                </p>
            )}

            {!info && !error && <p className='text-sm text-gray-500'>Loading...</p>}

            {info?.plans.map((plan) => (
                <div key={plan.id} className='flex items-center justify-between rounded bg-white p-4 shadow'>
                    <div>
                        <p className='flex items-center gap-2 font-medium'>
                            {plan.label}
                            {info.activePlans.includes(plan.id) && <PurchasedBadge />}
                        </p>
                        <p className='text-xl font-semibold'>₹{plan.price}</p>
                    </div>
                    <Button
                        type='button'
                        isLoading={payingPlan === plan.id}
                        disabled={payingPlan !== null}
                        onClick={() => handleBuy(plan.id)}
                    >
                        {info.isActive ? 'Extend' : 'Buy'}
                    </Button>
                </div>
            ))}
        </div>
    )
}