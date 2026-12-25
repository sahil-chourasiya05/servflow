import mongoose, { Types } from 'mongoose'
import { Bid } from '@/models/Bid.js'
import { ServiceRequest } from '@/models/ServiceRequest.js'
import { ApiError } from '@/utils/ApiError.js'
import type { IBid, IOrder } from '@/types/index.js'
import { emitBidAccepted, emitBidRejected } from '@/socket/bidSocket.js'
import { Order } from '@/models/Order.js'
import { Provider } from '@/models/Provider.js'
import { assertSlotFree } from '@/services/order/assertSlotFree.js'
import { Payment } from '@/models/Payment.js'

interface AcceptBidResult {
    bid: IBid
    order: IOrder
    rejectedProviderIds: string[]
}

export const loadPayableBid = async (bidId: string, clientId: string) => {
    if (!Types.ObjectId.isValid(bidId)) {
        throw ApiError.badRequest('Invalid bid id')
    }

    const bid = await Bid.findById(bidId)
    if (!bid) throw ApiError.notFound('Bid not found')

    const request = await ServiceRequest.findOne({ _id: bid.request, client: clientId })
    if (!request) throw ApiError.notFound('Bid not found')

    if (request.status !== 'open') throw ApiError.badRequest('This request is already closed')
    if (request.expiresAt <= new Date()) throw ApiError.badRequest('This request has expired')
    if (bid.status !== 'pending') throw ApiError.badRequest('This bid is no longer available')
    if (bid.scheduledAt <= new Date()) throw ApiError.badRequest('The time in this bid has passed')
    return { bid, request }
}

export const acceptBid = async (
    bidId: string,
    clientId: string,
    payment: { id: Types.ObjectId; razorpayPaymentId: string }
): Promise<AcceptBidResult> => {
    const { bid, request } = await loadPayableBid(bidId, clientId)
    if (!Types.ObjectId.isValid(bidId)) {
        throw ApiError.badRequest('Invalid bid id')
    }

    if (!bid) throw ApiError.notFound('Bid not found')

    if (!request) throw ApiError.notFound('Bid not found')

    if (request.status !== 'open') throw ApiError.badRequest('This request is already closed')
    if (request.expiresAt <= new Date()) throw ApiError.badRequest('This request has expired')
    if (bid.status !== 'pending') throw ApiError.badRequest('This bid is no longer available')
    if (bid.scheduledAt <= new Date()) throw ApiError.badRequest('The time in this bid has passed')

    const session = await mongoose.startSession()

    try {
        let result: AcceptBidResult | undefined

        await session.withTransaction(async () => {
            const closed = await ServiceRequest.findOneAndUpdate(
                { _id: request._id, status: 'open', expiresAt: { $gt: new Date() } },
                { status: 'closed' },
                { session }
            )
            if (!closed) throw ApiError.conflict('This request was just closed')

            const accepted = await Bid.findOneAndUpdate(
                { _id: bid._id, status: 'pending' },
                { status: 'accepted' },
                { new: true, session }
            )
            if (!accepted) throw ApiError.conflict('This bid is no longer available')

            await Provider.updateOne({ _id: accepted.provider }, { $inc: { bookingVersion: 1 } }, { session })
            await assertSlotFree(accepted.provider, accepted.scheduledAt, session)

            const others = await Bid.find({
                request: request._id,
                _id: { $ne: bid._id },
                status: 'pending',
            })
                .select('provider')
                .session(session)

            await Bid.updateMany(
                { _id: { $in: others.map((other) => other._id) } },
                { status: 'rejected' },
                { session }
            )

            const [order] = await Order.create(
                [
                    {
                        request: request._id,
                        client: request.client,
                        provider: accepted.provider,
                        bid: accepted._id,
                        price: accepted.price,
                        scheduledAt: accepted.scheduledAt,
                        paymentStatus: 'paid',
                    },
                ],
                { session }
            )
            if (!order) throw ApiError.internal('Could not create the order')

            const paid = await Payment.updateOne(
                { _id: payment.id, status: { $in: ['pending', 'failed'] } },
                { status: 'paid', razorpayPaymentId: payment.razorpayPaymentId, order: order._id },
                { session }
            )

            if (paid.modifiedCount === 0) throw ApiError.conflict('This payment was already processed')

            result = {
                bid: accepted,
                order,
                rejectedProviderIds: others.map((other) => other.provider.toString()),
            }
        })

        if (!result) throw ApiError.internal('Could not accept the bid')
        emitBidAccepted(result.bid.provider.toString(), request._id.toString(), result.bid._id.toString())
        emitBidRejected(result.rejectedProviderIds, request._id.toString())
        return result
    } finally {
        await session.endSession()
    }
}
