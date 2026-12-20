export type BidStatus = 'pending' | 'accepted' | 'rejected'
export type BidOutcome = 'waiting' | 'won' | 'lost' | 'cancelled' | 'expired'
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
    address: string | null
    travelFee: number
    ratingAverage: number | null
    ratingCount: number
}

export interface RequestBid extends Omit<Bid, 'provider'> {
    provider: BidProvider
}

export interface MyBid {
    _id: string
    price: number
    etaMinutes: number
    note?: string
    status: BidStatus
    outcome: BidOutcome
    createdAt: string
    request: {
        _id: string
        category: ServiceCategory
        description: string
        photoUrl?: string
    }
}