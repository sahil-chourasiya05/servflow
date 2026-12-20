import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'

export const reverseGeocode = async (longitude: number, latitude: number): Promise<string | null> => {
    const res = await api.get<ApiResponse<{ address: string | null }>>('/geocode/reverse', {
        params: { longitude, latitude },
    })
    return res.data.data.address
}