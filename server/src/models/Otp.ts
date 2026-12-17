import { Schema, model } from 'mongoose'
import { IOtp } from '@/types/index.js'
import { OTP_PURPOSES } from '@/constants/otp.js'

const otpSchema = new Schema<IOtp>({
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    purpose: {
        type: String,
        enum: OTP_PURPOSES,
        required: true
    },
    codeHash: {
        type: String,
        required: true
    },
    attempts: {
        type: Number,
        default: 0
    },
    sentAt: {
        type: Date,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true
    },
})

otpSchema.index({ email: 1, purpose: 1 }, { unique: true })
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export const Otp = model<IOtp>('Otp', otpSchema)