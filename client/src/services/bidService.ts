import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'
import type { Bid, PlaceBidInput } from '@/types/bid.types'

export const placeBid = async (requestId: string, input: PlaceBidInput): Promise<Bid> => {
    const res = await api.post<ApiResponse<Bid>>(`/requests/${requestId}/bids`, input)
    return res.data.data
}