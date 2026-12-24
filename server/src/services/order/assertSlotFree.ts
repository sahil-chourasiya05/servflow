import type { ClientSession, Types } from 'mongoose'
import { ORDER_SLOT_MS } from '@/constants/schedule.js'
import { Order } from '@/models/Order.js'
import { ApiError } from '@/utils/ApiError.js'

export const assertSlotFree = async (
    providerId: string | Types.ObjectId,
    time: Date,
    session: ClientSession | null = null
): Promise<void> => {
    const clash = await Order.exists({
        provider: providerId,
        status: { $in: ['accepted', 'in_progress'] },
        scheduledAt: {
            $gt: new Date(time.getTime() - ORDER_SLOT_MS),
            $lt: new Date(time.getTime() + ORDER_SLOT_MS),
        },
    }).session(session)

    if (clash) throw ApiError.conflict('The provider already has a job around this time')
}