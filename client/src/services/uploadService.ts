import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'

export const uploadRequestPhoto = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append('photo', file)

    const res = await api.post<ApiResponse<{ url: string }>>('/uploads/request-photo', formData)
    return res.data.data.url
}