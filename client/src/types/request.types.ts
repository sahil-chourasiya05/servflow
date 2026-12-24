import type { GeoPoint } from '@/types/auth.types'
import type { ServiceCategory } from '@/constants/categories'
import type { MyBid } from '@/types/bid.types'

export type RequestMode = 'direct' | 'broadcast'
export type RequestStatus = 'open' | 'closed' | 'expired' | 'cancelled'

export interface Schedule {
    kind: 'exact' | 'day' | 'flexible'
    start: string
    end: string
}

export interface ScheduleDraft {
    option: 'within' | 'exact' | 'day' | 'until'
    hours: string
    dateTime: string
    date: string
}

interface CreateRequestBase {
    category: ServiceCategory
    description: string
    longitude: number
    latitude: number
    photoUrl?: string
    schedule: Schedule
}

export interface CreateBroadcastRequestInput extends CreateRequestBase {
    mode: 'broadcast'
    radiusKm: number
}

export interface CreateDirectRequestInput extends CreateRequestBase {
    mode: 'direct'
    targetProviders: string[]
}

export type CreateRequestInput = CreateBroadcastRequestInput | CreateDirectRequestInput

export interface ServiceRequest {
    _id: string
    client: string
    category: ServiceCategory
    description: string
    photoUrl?: string
    address?: string
    mode: RequestMode
    targetProviders: string[]
    location: GeoPoint
    status: RequestStatus
    expiresAt: string
    createdAt: string
    updatedAt: string
    schedule: Schedule
}

export interface IncomingRequest {
    requestId: string
    category: ServiceCategory
    description: string
    photoUrl?: string
    address: string | null
    mode: RequestMode
    location: GeoPoint
    createdAt: string
    myBid: MyBid | null
    schedule: Schedule
}

export interface MyRequest {
    _id: string
    category: ServiceCategory
    description: string
    photoUrl?: string
    address?: string
    mode: RequestMode
    status: RequestStatus
    expiresAt: string
    createdAt: string
    bidCount: number
    orderId: string | null
    schedule: Schedule
}