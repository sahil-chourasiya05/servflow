import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'

export const getActivity = async (): Promise<boolean> => {
    const res = await api.get<ApiResponse<{ hasNew: boolean }>>('/activity')
    return res.data.data.hasNew
}

export const markSeen = async (): Promise<void> => {
    await api.patch('/activity/seen')
}