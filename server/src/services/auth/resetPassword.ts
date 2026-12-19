import { User } from '@/models/User.js'
import { verifyOtp } from '@/services/otp/verifyOtp.js'
import { ApiError } from '@/utils/ApiError.js'
import { normalizeEmail } from '@/utils/validators.js'
import { MIN_PASSWORD_LENGTH } from '@/constants/auth.js'

export const resetPassword = async (emailInput: unknown, code: unknown, newPassword: unknown) => {
    const email = normalizeEmail(emailInput)

    if (typeof newPassword !== 'string' || newPassword.length < MIN_PASSWORD_LENGTH) {
        throw ApiError.badRequest(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`)
    }

    await verifyOtp(email, 'reset_password', code)

    const user = await User.findOne({ email })
    if (!user) throw ApiError.notFound('Account not found')

    user.password = newPassword
    user.emailVerified = true
    await user.save()
}