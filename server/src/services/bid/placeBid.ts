import { Types } from 'mongoose'
import { Bid } from '@/models/Bid.js'
import { ServiceRequest } from '@/models/ServiceRequest.js'
import { ApiError } from '@/utils/ApiError.js'
import { emitNewBid } from '@/socket/bidSocket.js'
import { assertSlotFree } from '@/services/order/assertSlotFree.js'
import { parseBidTime } from '@/utils/schedule.js'

interface PlaceBidInput {
    requestId: string
    providerId: string
    price: number
    scheduledAt: unknown
    note?: string
}

export const placeBid = async ({ requestId, providerId, price, note, ...input }: PlaceBidInput) => {
    if (!Types.ObjectId.isValid(requestId)) {
        throw ApiError.badRequest('Invalid request id')
    }

    const request = await ServiceRequest.findById(requestId)
    if (!request) throw ApiError.notFound('Request not found')

    if (request.status !== 'open') {
        throw ApiError.badRequest('This request is no longer open')
    }

    if (request.expiresAt <= new Date()) {
        throw ApiError.badRequest('This request has expired')
    }

    const isTarget = request.targetProviders?.some((id) => id.toString() === providerId)
    if (!isTarget) throw ApiError.forbidden('This request was not sent to you')

    if (await Bid.exists({ request: requestId, provider: providerId })) {
        throw ApiError.conflict('You have already placed a bid on this request')
    }

    const scheduledAt = parseBidTime(input.scheduledAt, request.schedule)
    await assertSlotFree(providerId, scheduledAt)

    const bid = await Bid.create({ request: requestId, provider: providerId, price, scheduledAt, note })

    emitNewBid(request.client.toString(), requestId, bid._id.toString())

    return bid
}
