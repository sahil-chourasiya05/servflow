import { Request, Response } from 'express'
import { Payment } from '@/models/Payment.js'
import { initiatePayment } from '@/services/payment/initiatePayment.js'
import { verifyPayment } from '@/services/payment/verifyPayment.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { asyncHandler } from '@/utils/asyncHandler.js'
import { retryOrderRefund } from '@/services/payment/refundOrder.js'

export const createPayment = asyncHandler(async (req: Request, res: Response) => {
    const result = await initiatePayment(String(req.body?.bidId), req.user!.id)

    res.status(201).json(new ApiResponse(201, 'Payment started', result))
})

export const confirmPayment = asyncHandler(async (req: Request, res: Response) => {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body ?? {}
    const orderId = await verifyPayment(req.user!.id, razorpayOrderId, razorpayPaymentId, razorpaySignature)

    res.status(200).json(new ApiResponse(200, 'Payment successful, bid accepted', { orderId }))
})

export const releasePayment = asyncHandler(async (req: Request, res: Response) => {
    await Payment.updateOne(
        { razorpayOrderId: String(req.body?.razorpayOrderId), client: req.user!.id, status: 'pending' },
        { status: 'failed' }
    )

    res.status(200).json(new ApiResponse(200, 'Payment cancelled'))
})

export const retryRefund = asyncHandler(async (req: Request, res: Response) => {
    await retryOrderRefund(String(req.body?.orderId), req.user!.id)

    res.status(200).json(new ApiResponse(200, 'Refund started'))
})