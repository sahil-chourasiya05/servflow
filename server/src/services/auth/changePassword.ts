import { MIN_PASSWORD_LENGTH } from '@/constants/auth.js'
import { User } from '@/models/User.js'
import { ApiError } from '@/utils/ApiError.js'

export const changePassword = async (
    userId: string,
    currentPassword: unknown,
    newPassword: unknown
): Promise<void> => {
    if (typeof currentPassword !== 'string' || currentPassword.length === 0) {
        throw ApiError.badRequest('Current password is required')
    }
    if (typeof newPassword !== 'string' || newPassword.length < MIN_PASSWORD_LENGTH) {
        throw ApiError.badRequest(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`)
    }
    if (newPassword === currentPassword) {
        throw ApiError.badRequest('New password must be different from the current one')
    }

    const user = await User.findById(userId).select('+password')
    if (!user) throw ApiError.notFound('User not found')

    if (!(await user.comparePassword(currentPassword))) {
        throw ApiError.badRequest('Current password is incorrect')
    }

    user.password = newPassword
    await user.save()
}