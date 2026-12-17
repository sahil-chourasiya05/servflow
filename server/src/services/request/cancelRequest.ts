import { Types } from 'mongoose'
import { Bid } from '@/models/Bid.js'
import { ServiceRequest } from '@/models/ServiceRequest.js'
import { emitBidRejected } from '@/socket/bidSocket.js'
import { ApiError } from '@/utils/ApiError.js'

export const cancelRequest = async (requestId: string, clientId: string) => {
    if (!Types.ObjectId.isValid(requestId)) {
        throw ApiError.badRequest('Invalid request id')
    }

    const request = await ServiceRequest.findOneAndUpdate(
        { _id: requestId, client: clientId, status: 'open' },
        { status: 'cancelled' },
        { new: true }
    )

    if (!request) {
        const existing = await ServiceRequest.findOne({ _id: requestId, client: clientId }).select('status')
        if (!existing) throw ApiError.notFound('Request not found')

        throw ApiError.badRequest(`Cannot cancel a request that is ${existing.status}`)
    }

    await Bid.updateMany({ request: request._id, status: 'pending' }, { status: 'rejected' })

    emitBidRejected(
        (request.targetProviders ?? []).map((id) => id.toString()),
        request._id.toString()
    )

    return request
}