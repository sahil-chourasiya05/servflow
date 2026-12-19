import { Client } from '@/models/Client.js'
import { Provider } from '@/models/Provider.js'
import { MAX_ADDRESS_LABEL_LENGTH, MAX_SAVED_ADDRESSES } from '@/constants/profile.js'
import type { UserRole } from '@/types/index.js'
import { ApiError } from '@/utils/ApiError.js'
import { assertValidCategory, assertValidGeoPoint } from '@/utils/validators.js'
import { reverseGeocode } from '@/services/geocoding/reverseGeocode.js'

type Updates = Record<string, unknown>

const toGeoPoint = (point: unknown) => {
    assertValidGeoPoint(point)

    return { type: 'Point', coordinates: (point as { coordinates: number[] }).coordinates }
}

const pickSharedFields = (input: Updates): Updates => {
    const updates: Updates = {}

    if (input.name !== undefined) updates.name = input.name
    if (input.phone !== undefined) updates.phone = input.phone

    return updates
}

const coordinatesKey = (coordinates: number[]) => `${coordinates[0]},${coordinates[1]}`

const pickProviderFields = async (input: Updates): Promise<Updates> => {
    const updates: Updates = {}

    if (input.category !== undefined) {
        assertValidCategory(input.category)
        updates.category = input.category
    }
    if (input.travelFee !== undefined) updates.travelFee = input.travelFee
    if (input.location !== undefined) {
        const location = toGeoPoint(input.location)

        const [lng, lat] = location.coordinates
        
        if (lng === undefined || lat === undefined) {
            throw ApiError.badRequest('Invalid location coordinates')
        }

        updates.location = location
        updates.address = (await reverseGeocode(lng, lat)) ?? ''
    }

    return updates
}

const pickClientFields = async (input: Updates, userId: string): Promise<Updates> => {
    if (input.savedAddresses === undefined) return {}

    const addresses = input.savedAddresses
    if (!Array.isArray(addresses) || addresses.length > MAX_SAVED_ADDRESSES) {
        throw ApiError.badRequest(`You can save up to ${MAX_SAVED_ADDRESSES} addresses`)
    }

    const current = await Client.findById(userId).select('savedAddresses').lean()
    const known = new Map(
        (current?.savedAddresses ?? []).map((saved) => [
            coordinatesKey(saved.location.coordinates),
            saved.address ?? '',
        ])
    )
    const resolved = []

    for (const address of addresses) {
        const { label, location } = (address ?? {}) as { label?: unknown; location?: unknown }
        const trimmed = typeof label === 'string' ? label.trim() : ''

        if (trimmed.length === 0 || trimmed.length > MAX_ADDRESS_LABEL_LENGTH) {
            throw ApiError.badRequest(`Address label must be 1 to ${MAX_ADDRESS_LABEL_LENGTH} characters`)
        }

        const point = toGeoPoint(location)
        const [lng, lat] = point.coordinates

        if (lng === undefined || lat === undefined) {
            throw ApiError.badRequest('Invalid location coordinates')
        }

        resolved.push({
            label: trimmed,
            location: point,
            address:
                known.get(coordinatesKey(point.coordinates)) ||
                (await reverseGeocode(lng, lat)) ||
                '',
        })
    }

    return { savedAddresses: resolved }
}

export const updateProfile = async (userId: string, role: UserRole, body: unknown) => {
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        throw ApiError.badRequest('Invalid request body')
    }

    const input = body as Updates
    if ('email' in input) throw ApiError.badRequest('Email cannot be changed')

    const updates = {
        ...pickSharedFields(input),
        ...(role === 'provider' ? await pickProviderFields(input) : await pickClientFields(input, userId)),
    }
    if (Object.keys(updates).length === 0) throw ApiError.badRequest('Nothing to update')

    const options = { new: true, runValidators: true }
    const user =
        role === 'provider'
            ? await Provider.findByIdAndUpdate(userId, updates, options)
            : await Client.findByIdAndUpdate(userId, updates, options)

    if (!user) throw ApiError.notFound('User not found')

    return user
}