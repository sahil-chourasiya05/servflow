import { User } from '@/models/User.js'
import { issueOtp } from '@/services/otp/issueOtp.js'
import { normalizeEmail } from '@/utils/validators.js'

export const resendVerification = async (emailInput: unknown): Promise<void> => {
    const email = normalizeEmail(emailInput)

    const user = await User.findOne({ email }).select('emailVerified')
    if (user && !user.emailVerified) await issueOtp(email, 'verify_email')
}