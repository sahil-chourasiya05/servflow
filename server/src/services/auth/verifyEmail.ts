import { User } from '@/models/User.js'
import { verifyOtp } from '@/services/otp/verifyOtp.js'
import { ApiError } from '@/utils/ApiError.js'
import { signToken } from '@/utils/jwt.js'
import { normalizeEmail } from '@/utils/validators.js'

export const verifyEmail = async (emailInput: unknown, code: unknown) => {
    const email = normalizeEmail(emailInput)

    await verifyOtp(email, 'verify_email', code)

    const user = await User.findOneAndUpdate({ email }, { emailVerified: true }, { new: true })
    if (!user) throw ApiError.notFound('Account not found')

    const token = signToken({ id: user._id.toString(), role: user.role })

    return {
        user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
        token,
    }
}