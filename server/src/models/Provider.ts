import { Schema } from 'mongoose'
import { User } from './User.js'
import { IProvider } from '@/types/index.js'
import { SERVICE_CATEGORIES } from '@/constants/categories.js'

const providerSchema = new Schema<IProvider>({
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: {
            values: SERVICE_CATEGORIES,
            message: '{VALUE} is not a valid category',
        },
        trim: true,
    },
    travelFee: {
        type: Number,
        required: [true, 'Travel fee is required'],
        min: [0, 'Travel fee cannot be negative'],
    },
    isOnline: {
        type: Boolean,
        default: false,
    },
    lastSeenAt: {
        type: Date
    },
    address: {
        type: String,
        trim: true,
        maxlength: 150
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point',
        },
        coordinates: {
            type: [Number],
            required: [true, 'Coordinates are required'],
            validate: {
                validator: function (v: number[]) {
                    return v.length === 2;
                },
                message: 'Coordinates must contain exactly [longitude, latitude]'
            }
        }
    },
    bookingVersion: {
        type: Number,
        default: 0,
        select: false
    },
    ratingSum: {
        type: Number,
        default: 0,
        min: 0
    },
    ratingCount: {
        type: Number,
        default: 0,
        min: 0
    },
})

providerSchema.index({
    category: 1,
    location: '2dsphere'
})

export const Provider = User.discriminator<IProvider>('provider', providerSchema)
