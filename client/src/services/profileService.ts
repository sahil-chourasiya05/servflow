import api from '@/services/api'
import type { UpdateProfileInput } from '@/types/profile.types'

export const updateProfile = async (input: UpdateProfileInput): Promise<void> => {
    await api.patch('/auth/me', input)
}

export const changePassword = async (currentPassword: string, newPassword: string): Promise<void> => {
    await api.patch('/auth/password', { currentPassword, newPassword })
}