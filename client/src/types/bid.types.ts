export type BidStatus = 'pending' | 'accepted' | 'rejected'
import type { ServiceCategory } from '@/constants/categories'

export interface PlaceBidInput {
    price: number
    etaMinutes: number
    note?: string
}

export interface Bid {
    _id: string
    request: string
    provider: string
    price: number
    etaMinutes: number
    note?: string
    status: BidStatus
    createdAt: string
    updatedAt: string
}

export interface MyBid {
    id: string
    price: number
    etaMinutes: number
    status: BidStatus
}

export interface BidProvider {
    _id: string
    name: string
    category: ServiceCategory
    travelFee: number
    ratingAverage: number | null
    ratingCount: number
}

export interface RequestBid extends Omit<Bid, 'provider'> {
    provider: BidProvider
}