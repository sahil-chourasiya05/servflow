import { Types } from 'mongoose'
import { Bid } from '@/models/Bid.js'
import { Order } from '@/models/Order.js'
import { ServiceRequest } from '@/models/ServiceRequest.js'

export const getMyRequests = async (clientId: string) => {
    const requests = await ServiceRequest.find({ client: clientId })
        .select('category address description photoUrl mode status schedule expiresAt createdAt')
        .sort({ createdAt: -1 })
        .limit(50)
        .lean()

    const ids = requests.map((request) => request._id)

    const [bidCounts, orders] = await Promise.all([
        Bid.aggregate<{ _id: Types.ObjectId; count: number }>([
            { $match: { request: { $in: ids } } },
            { $group: { _id: '$request', count: { $sum: 1 } } },
        ]),
        Order.find({ request: { $in: ids } }).select('request').lean(),
    ])

    const countByRequest = new Map(bidCounts.map((item) => [item._id.toString(), item.count]))
    const orderByRequest = new Map(
        orders.map((order) => [order.request.toString(), order._id.toString()])
    )
    const now = new Date()

    return requests.map((request) => ({
        ...request,
        status: request.status === 'open' && request.expiresAt <= now ? 'expired' : request.status,
        bidCount: countByRequest.get(request._id.toString()) ?? 0,
        orderId: orderByRequest.get(request._id.toString()) ?? null,
    }))
}
