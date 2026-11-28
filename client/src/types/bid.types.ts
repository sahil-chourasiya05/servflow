export type BidStatus = 'pending' | 'accepted' | 'rejected'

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