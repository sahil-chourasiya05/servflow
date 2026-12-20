import type { ServiceCategory } from '@/constants/categories'
import type { GeoPoint } from '@/types/auth.types'

export interface SavedAddressInput {
    label: string
    address?: string
    location: GeoPoint
}

export interface UpdateProfileInput {
    name?: string
    phone?: string
    category?: ServiceCategory
    travelFee?: number
    location?: GeoPoint
    savedAddresses?: SavedAddressInput[]
}