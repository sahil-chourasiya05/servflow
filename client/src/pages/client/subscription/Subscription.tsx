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
import { PageHeader } from '@/components/common/PageHeader/PageHeader'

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

    const sixMonth = info?.plans.find((plan) => plan.id === 'six_months')
    const yearly = info?.plans.find((plan) => plan.id === 'yearly')
    const saving = sixMonth && yearly ? sixMonth.price * 2 - yearly.price : 0

    return (
        <div className='mx-auto flex max-w-3xl flex-col gap-6'>
            <PageHeader title='Subscription'>Pay ₹0 platform fee while your plan is active.</PageHeader>

            {error && <p role='alert' className='alert-error'>{error}</p>}

            {info?.isActive && info.expiresAt && (
                <p className='rounded-xl bg-green-500/15 px-4 py-3 text-sm font-medium text-green-600'>
                    Active till {new Date(info.expiresAt).toLocaleDateString()}. Buying again extends it.
                </p>
            )}

            {!info && !error && <p className='text-sm text-muted'>Loading...</p>}

            <div className='grid gap-4 sm:grid-cols-2'>
                {info?.plans.map((plan) => (
                    <div key={plan.id} className={`card flex flex-col gap-4 p-6 px-8 ${plan.id === 'yearly' ? 'border-primary ring-1 ring-primary' : ''}`}>
                        <div className='flex items-center justify-between gap-2'>
                            <p className='flex items-center gap-2 font-semibold'>
                                {plan.label}
                                {info.activePlans.includes(plan.id) && <PurchasedBadge />}
                            </p>
                            {plan.id === 'yearly' && saving > 0 && (
                                <span className='badge bg-primary/10 text-primary'>Best value · save ₹{saving}</span>
                            )}
                        </div>
                        <p className='font-sans text-4xl font-bold'>₹{plan.price}</p>
                        <ul className='space-y-2 text-sm text-muted'>
                            <li>✓ ₹0 platform fee on every booking</li>
                            <li>✓ Extends your current plan if active</li>
                        </ul>
                        <Button type='button' isLoading={payingPlan === plan.id} disabled={payingPlan !== null} onClick={() => handleBuy(plan.id)}>
                            {info.isActive ? 'Extend' : 'Buy'}
                        </Button>
                    </div>
                ))}
            </div>

            <p className='text-xs text-muted'>Without a plan the platform fee is ₹40 for a service fee up to ₹1000 and ₹60 above it.</p>
        </div>
    )
}