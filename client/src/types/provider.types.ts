import type { ServiceCategory } from '@/constants/categories'

export interface NearbyProvidersParams {
    category: ServiceCategory
    longitude: number
    latitude: number
    radiusKm: number
}

export interface NearbyProvider {
    id: string
    name: string
    category: ServiceCategory
    address: string | null
    travelFee: number
    distanceKm: number
    ratingAverage: number | null
    ratingCount: number
    lastSeenAt: string | null
}