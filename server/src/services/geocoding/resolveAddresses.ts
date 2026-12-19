import { reverseGeocode } from './reverseGeocode.js'

interface PointLike {
    coordinates: [number, number]
}

interface AddressInput {
    role: string
    location?: PointLike
    savedAddresses?: { label: string; location: PointLike }[]
}

const addressOf = async (point: PointLike): Promise<string> =>
    (await reverseGeocode(point.coordinates[0], point.coordinates[1])) ?? ''

export const resolveAddresses = async (input: AddressInput) => {
    if (input.role === 'provider' && input.location) {
        return { address: await addressOf(input.location) }
    }

    if (input.role === 'client' && input.savedAddresses) {
        const savedAddresses: { label: string; location: PointLike; address: string }[] = []

        for (const entry of input.savedAddresses) {
            savedAddresses.push({ ...entry, address: await addressOf(entry.location) })
        }

        return { savedAddresses }
    }

    return {}
}