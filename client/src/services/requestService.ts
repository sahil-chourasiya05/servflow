import api from '@/services/api'
import type { ApiResponse } from '@/types/auth.types'
import type { CreateRequestInput, ServiceRequest, IncomingRequest, MyRequest } from '@/types/request.types'

export const createRequest = async (input: CreateRequestInput): Promise<ServiceRequest> => {
    const res = await api.post<ApiResponse<ServiceRequest>>('/requests', input)
    return res.data.data
}

export const getIncomingRequests = async (): Promise<IncomingRequest[]> => {
    const res = await api.get<ApiResponse<IncomingRequest[]>>('/requests/incoming')
    return res.data.data
}

export const getMyRequests = async (): Promise<MyRequest[]> => {
    const res = await api.get<ApiResponse<MyRequest[]>>('/requests/mine')
    return res.data.data
}

export const cancelRequest = async (requestId: string): Promise<void> => {
    await api.patch(`/requests/${requestId}/cancel`)
}