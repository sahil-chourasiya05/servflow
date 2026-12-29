import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'
import type { Earnings } from '@/types/earning.types'

export const getMyEarnings = async (): Promise<Earnings> => {
    const res = await api.get<ApiResponse<Earnings>>('/earnings')
    return res.data.data
}