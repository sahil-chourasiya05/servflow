import mongoose, { Types } from 'mongoose'
import { Order } from '@/models/Order.js'
import { Provider } from '@/models/Provider.js'
import { Review } from '@/models/Review.js'
import { ApiError } from '@/utils/ApiError.js'
import type { IReview } from '@/types/index.js'

interface CreateReviewInput {
    orderId: string
    clientId: string
    rating: number
    comment?: string
}

export const createReview = async ({ orderId, clientId, rating, comment }: CreateReviewInput) => {
    if (!Types.ObjectId.isValid(orderId)) {
        throw ApiError.badRequest('Invalid order id')
    }

    const order = await Order.findOne({ _id: orderId, client: clientId })
    if (!order) throw ApiError.notFound('Order not found')

    if (order.status !== 'completed') {
        throw ApiError.badRequest('You can review only a completed order')
    }

    if (await Review.exists({ order: order._id })) {
        throw ApiError.conflict('You have already reviewed this order')
    }

    const session = await mongoose.startSession()

    try {
        let review: IReview | undefined

        await session.withTransaction(async () => {
            const [created] = await Review.create(
                [{
                    order: order._id,
                    client: clientId,
                    provider: order.provider,
                    rating,
                    comment
                }],
                { session }
            )

            if (!created) {
                throw ApiError.internal('Could not save the review')
            }

            review = created

            await Provider.updateOne(
                {
                    _id: order.provider
                },
                {
                    $inc: {
                        ratingSum: created.rating,
                        ratingCount: 1
                    }
                },
                { session }
            )
        })

        if (!review) throw ApiError.internal('Could not save the review')
        return review
    } finally {
        await session.endSession()
    }
}