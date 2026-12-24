import { Types } from 'mongoose'
import { Bid } from '@/models/Bid.js'
import type { BidStatus } from '@/constants/bid.js'
import type { RequestStatus } from '@/types/index.js'
import type { Schedule } from '@/utils/schedule.js'

export type BidOutcome = 'waiting' | 'won' | 'lost' | 'cancelled' | 'expired'

interface PopulatedRequest {
    _id: Types.ObjectId
    category: string
    description: string
    photoUrl?: string
    status: RequestStatus
    schedule: Schedule
    expiresAt: Date
}

const getOutcome = (status: BidStatus, request: PopulatedRequest, now: Date): BidOutcome => {
    if (status === 'accepted') return 'won'
    if (status === 'rejected') return request.status === 'cancelled' ? 'cancelled' : 'lost'

    return request.status === 'expired' || request.expiresAt <= now ? 'expired' : 'waiting'
}

export const getMyBids = async (providerId: string) => {
    const bids = await Bid.find({ provider: providerId })
        .sort({ createdAt: -1 })
        .limit(50)
        .populate<{ request: PopulatedRequest }>(
            'request',
            'category description photoUrl status expiresAt schedule'
        )
        .lean()

    const now = new Date()

    return bids.map((bid) => ({
        ...bid,
        outcome: getOutcome(bid.status, bid.request, now),
    }))
}
