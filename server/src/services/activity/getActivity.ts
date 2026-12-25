import { Bid } from '@/models/Bid.js'
import { Order } from '@/models/Order.js'
import { ServiceRequest } from '@/models/ServiceRequest.js'
import { User } from '@/models/User.js'
import type { UserRole } from '@/types/index.js'

export const getActivity = async (userId: string, role: UserRole): Promise<boolean> => {
    const user = await User.findById(userId).select('+activitySeenAt')
    const since = user?.activitySeenAt ?? new Date(0)

    if (role === 'provider') {
        const job = await Order.exists({ provider: userId, status: 'accepted', createdAt: { $gt: since } })
        return Boolean(job)
    }

    const requestIds = await ServiceRequest.find({
        client: userId,
        status: 'open',
        expiresAt: { $gt: new Date() },
    }).distinct('_id')

    const bid = await Bid.exists({ request: { $in: requestIds }, status: 'pending', createdAt: { $gt: since } })

    return Boolean(bid)
}