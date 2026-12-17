import { timingSafeEqual } from 'node:crypto'
import { OTP_LENGTH, OTP_MAX_ATTEMPTS, type OtpPurpose } from '@/constants/otp.js'
import { Otp } from '@/models/Otp.js'
import { ApiError } from '@/utils/ApiError.js'
import { hashOtp } from './issueOtp.js'

const EXPIRED_MESSAGE = 'Invalid or expired code. Please request a new one'

export const verifyOtp = async (email: string, purpose: OtpPurpose, code: unknown): Promise<void> => {
    if (typeof code !== 'string' || !new RegExp(`^\\d{${OTP_LENGTH}}$`).test(code)) {
        throw ApiError.badRequest(`Enter the ${OTP_LENGTH}-digit code`)
    }

    const otp = await Otp.findOneAndUpdate(
        { email, purpose, expiresAt: { $gt: new Date() }, attempts: { $lt: OTP_MAX_ATTEMPTS } },
        { $inc: { attempts: 1 } },
        { new: true }
    )
    if (!otp) throw ApiError.badRequest(EXPIRED_MESSAGE)

    const expected = Buffer.from(otp.codeHash, 'hex')
    const actual = Buffer.from(hashOtp(email, purpose, code), 'hex')

    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
        const left = OTP_MAX_ATTEMPTS - otp.attempts
        throw ApiError.badRequest(
            left > 0
                ? `Incorrect code. ${left} ${left === 1 ? 'attempt' : 'attempts'} left`
                : 'Too many incorrect attempts. Please request a new code'
        )
    }

    const consumed = await Otp.findOneAndDelete({ _id: otp._id })
    if (!consumed) throw ApiError.badRequest(EXPIRED_MESSAGE)
}