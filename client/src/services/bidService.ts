import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'
import type { Bid, MyBid, PlaceBidInput, RequestBid } from '@/types/bid.types'

export const placeBid = async (requestId: string, input: PlaceBidInput): Promise<Bid> => {
    const res = await api.post<ApiResponse<Bid>>(`/requests/${requestId}/bids`, input)
    return res.data.data
}

export const getRequestBids = async (requestId: string): Promise<RequestBid[]> => {
    const res = await api.get<ApiResponse<RequestBid[]>>(`/requests/${requestId}/bids`)
    return res.data.data
}

export const acceptBid = async (bidId: string): Promise<Bid> => {
    const res = await api.patch<ApiResponse<Bid>>(`/bids/${bidId}/accept`)
    return res.data.data
}

export const getMyBids = async (): Promise<MyBid[]> => {
    const res = await api.get<ApiResponse<MyBid[]>>('/bids/mine')
    return res.data.data
}