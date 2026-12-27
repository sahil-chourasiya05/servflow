import { Request, Response } from 'express'
import { razorpay } from '@/config/razorpay.js'
import { env } from '@/config/env.js'
import { SUBSCRIPTION_PLAN_IDS, SUBSCRIPTION_PLANS, type SubscriptionPlanId } from '@/constants/subscription.js'
import { Client } from '@/models/Client.js'
import { Subscription } from '@/models/Subscription.js'
import { assertPaymentSignature } from '@/services/payment/signature.js'
import { activateSubscription } from '@/services/subscription/activateSubscription.js'
import { ApiError } from '@/utils/ApiError.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { asyncHandler } from '@/utils/asyncHandler.js'

export const getSubscription = asyncHandler(async (req: Request, res: Response) => {
    const client = await Client.findById(req.user!.id).select('subscriptionExpiresAt')
    const expiresAt = client?.subscriptionExpiresAt ?? null

    const isActive = Boolean(expiresAt && expiresAt > new Date())
    const activePlans = isActive
        ? await Subscription.distinct('plan', {
            client: req.user!.id,
            status: 'paid',
            expiresAt: { $gt: new Date() },
        })
        : []

    res.status(200).json(
        new ApiResponse(200, 'Subscription fetched successfully', {
            isActive,
            activePlans,
            expiresAt,
            plans: SUBSCRIPTION_PLAN_IDS.map((id) => ({ id, ...SUBSCRIPTION_PLANS[id] })),
        })
    )
})

export const createSubscriptionOrder = asyncHandler(async (req: Request, res: Response) => {
    const plan = req.body?.plan as SubscriptionPlanId
    if (!SUBSCRIPTION_PLAN_IDS.includes(plan)) throw ApiError.badRequest('Choose a valid plan')

    const pending = await Subscription.find({ client: req.user!.id, status: 'pending' })
        .sort({ createdAt: -1 })
        .limit(5)

    for (const record of pending) {
        const { items } = await razorpay.orders.fetchPayments(record.razorpayOrderId)
        const captured = items.find((item) => item.status === 'captured')

        if (captured) {
            await activateSubscription(record._id, captured.id)
            res.status(200).json(new ApiResponse(200, 'Subscription activated', { activated: true }))
            return
        }
    }

    const { price } = SUBSCRIPTION_PLANS[plan]
    let razorpayOrderId = pending.find((item) => item.plan === plan && item.amount === price)?.razorpayOrderId

    if (!razorpayOrderId) {
        const order = await razorpay.orders.create({
            amount: price * 100,
            currency: 'INR',
            receipt: `sub_${req.user!.id}`,
        })
        razorpayOrderId = order.id
        await Subscription.create({ client: req.user!.id, plan, amount: price, razorpayOrderId })
    }

    res.status(201).json(
        new ApiResponse(201, 'Payment started', {
            keyId: env.RAZORPAY.keyId,
            razorpayOrderId,
            amount: price * 100,
        })
    )
})

export const verifySubscription = asyncHandler(async (req: Request, res: Response) => {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body ?? {}
    if (
        typeof razorpayOrderId !== 'string' ||
        typeof razorpayPaymentId !== 'string' ||
        typeof razorpaySignature !== 'string'
    ) {
        throw ApiError.badRequest('Payment details are missing')
    }

    const record = await Subscription.findOne({ razorpayOrderId, client: req.user!.id })
    if (!record) throw ApiError.notFound('Payment not found')

    assertPaymentSignature(record.razorpayOrderId, razorpayPaymentId, razorpaySignature)
    await activateSubscription(record._id, razorpayPaymentId)

    res.status(200).json(new ApiResponse(200, 'Subscription activated'))
})