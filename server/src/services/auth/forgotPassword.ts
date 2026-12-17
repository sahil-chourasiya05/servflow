import { User } from '@/models/User.js'
import { issueOtp } from '@/services/otp/issueOtp.js'
import { normalizeEmail } from '@/utils/validators.js'

export const forgotPassword = async (emailInput: unknown): Promise<void> => {
    const email = normalizeEmail(emailInput)

    if (await User.exists({ email })) await issueOtp(email, 'reset_password')
}