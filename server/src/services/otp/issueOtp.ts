import { createHmac, randomInt } from 'node:crypto'
import { env } from '@/config/env.js'
import {
    OTP_EXPIRY_MINUTES,
    OTP_LENGTH,
    OTP_RESEND_COOLDOWN_SECONDS,
    type OtpPurpose,
} from '@/constants/otp.js'
import { Otp } from '@/models/Otp.js'
import { sendOtpEmail } from '@/services/mail//sendOtpEmail.js'
import { ApiError } from '@/utils/ApiError.js'

export const hashOtp = (email: string, purpose: OtpPurpose, code: string): string =>
    createHmac('sha256', env.JWT_SECRET).update(`${email}:${purpose}:${code}`).digest('hex')

export const issueOtp = async (email: string, purpose: OtpPurpose): Promise<void> => {
    const now = new Date()

    const existing = await Otp.findOne({ email, purpose }).select('sentAt')
    if (existing && now.getTime() - existing.sentAt.getTime() < OTP_RESEND_COOLDOWN_SECONDS * 1000) {
        throw new ApiError(429, 'Please wait a minute before requesting another code')
    }

    const code = randomInt(0, 10 ** OTP_LENGTH).toString().padStart(OTP_LENGTH, '0')

    await Otp.findOneAndUpdate(
        { email, purpose },
        {
            codeHash: hashOtp(email, purpose, code),
            attempts: 0,
            sentAt: now,
            expiresAt: new Date(now.getTime() + OTP_EXPIRY_MINUTES * 60 * 1000),
        },
        { upsert: true }
    )

    try {
        await sendOtpEmail(email, code, purpose)
    } catch (error) {
        await Otp.deleteOne({ email, purpose })
        throw error
    }
}