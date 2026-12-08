import { Schema, model } from 'mongoose'
import { IReview } from '@/types/index.js'
import { MAX_RATING, MAX_REVIEW_COMMENT_LENGTH, MIN_RATING } from '@/constants/review.js'

const reviewSchema = new Schema<IReview>(
    {
        order: {
            type: Schema.Types.ObjectId,
            ref: 'Order',
            required: true
        },
        client: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        provider: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        rating: {
            type: Number,
            required: [true, 'Rating is required'],
            min: [MIN_RATING, `Rating must be at least ${MIN_RATING}`],
            max: [MAX_RATING, `Rating cannot exceed ${MAX_RATING}`],
            validate: { validator: Number.isInteger, message: 'Rating must be a whole number' },
        },
        comment: {
            type: String,
            trim: true,
            maxlength: [
                MAX_REVIEW_COMMENT_LENGTH,
                `Comment cannot exceed ${MAX_REVIEW_COMMENT_LENGTH} characters`,
            ],
        },
    },
    { timestamps: true }
)

reviewSchema.index({ order: 1 }, { unique: true })
reviewSchema.index({ provider: 1, createdAt: -1 })

export const Review = model<IReview>('Review', reviewSchema)