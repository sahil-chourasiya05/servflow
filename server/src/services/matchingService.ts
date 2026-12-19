import { Provider } from '@/models/Provider.js'
import { calculateDistanceKm } from '@/utils/distance.js'
import { getRatingAverage } from '@/utils/rating.js'

const MAX_RESULTS = 50

interface FindNearbyProvidersInput {
    category: string
    longitude: number
    latitude: number
    radiusKm?: number
}

export interface NearbyProvider {
    id: string
    name: string
    category: string
    address: string | null
    travelFee: number
    distanceKm: number
    ratingAverage: number | null
    ratingCount: number
    lastSeenAt: Date | null
}

export const findNearbyProviders = async ({
    category,
    longitude,
    latitude,
    radiusKm = 5,
}: FindNearbyProvidersInput): Promise<NearbyProvider[]> => {
    const providers = await Provider.find({
        category,
        isOnline: true,
        location: {
            $near: {
                $geometry: {
                    type: 'Point',
                    coordinates: [longitude, latitude],
                },
                $maxDistance: radiusKm * 1000,
            },
        },
    })
        .select('name category travelFee address location ratingSum ratingCount lastSeenAt')
        .limit(MAX_RESULTS)

    return providers.map((provider) => ({
        id: provider._id.toString(),
        name: provider.name,
        category: provider.category,
        address: provider.address || null,
        travelFee: provider.travelFee,
        distanceKm:
            Math.round(
                calculateDistanceKm(
                    { latitude, longitude },
                    {
                        latitude: provider.location.coordinates[1],
                        longitude: provider.location.coordinates[0],
                    }
                ) * 10
            ) / 10,
        ratingAverage: getRatingAverage(provider.ratingSum, provider.ratingCount),
        ratingCount: provider.ratingCount ?? 0,
        lastSeenAt: provider.lastSeenAt ?? null,
    }))
}