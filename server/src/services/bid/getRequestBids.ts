import { Types } from 'mongoose'
import { Bid } from '@/models/Bid.js'
import { ServiceRequest } from '@/models/ServiceRequest.js'
import { ApiError } from '@/utils/ApiError.js'
import { getRatingAverage } from '@/utils/rating.js'
import { getPlatformFee, isClientSubscribed } from '@/services/payment/fees.js'

interface PopulatedProvider {
    _id: Types.ObjectId
    name: string
    category: string
    address?: string
    travelFee: number
    ratingSum?: number
    ratingCount?: number
}

export const getRequestBids = async (requestId: string, clientId: string) => {
    if (!Types.ObjectId.isValid(requestId)) {
        throw ApiError.badRequest('Invalid request id')
    }

    const request = await ServiceRequest.findOne({ _id: requestId, client: clientId })
    if (!request) throw ApiError.notFound('Request not found')

    const bids = await Bid.find({ request: requestId })
        .populate<{ provider: PopulatedProvider }>(
            'provider',
            'name category address travelFee ratingSum ratingCount'
        )
        .sort({ price: 1 })
        .lean()

    const isSubscribed = await isClientSubscribed(clientId)

    return bids.map(({ provider, ...bid }) => ({
        ...bid,
        provider: {
            _id: provider._id,
            name: provider.name,
            category: provider.category,
            address: provider.address || null,
            travelFee: provider.travelFee,
            ratingAverage: getRatingAverage(provider.ratingSum, provider.ratingCount),
            ratingCount: provider.ratingCount ?? 0,
            platformFee: getPlatformFee(bid.price, isSubscribed),
            totalAmount: bid.price + getPlatformFee(bid.price, isSubscribed),
        },
    }))
}