import { Client } from '@/models/Client.js'
import { Provider } from '@/models/Provider.js'
import { MAX_ADDRESS_LABEL_LENGTH, MAX_SAVED_ADDRESSES } from '@/constants/profile.js'
import type { UserRole } from '@/types/index.js'
import { ApiError } from '@/utils/ApiError.js'
import { assertValidCategory, assertValidGeoPoint } from '@/utils/validators.js'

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

const pickProviderFields = (input: Updates): Updates => {
    const updates: Updates = {}

    if (input.category !== undefined) {
        assertValidCategory(input.category)
        updates.category = input.category
    }
    if (input.travelFee !== undefined) updates.travelFee = input.travelFee
    if (input.location !== undefined) updates.location = toGeoPoint(input.location)

    return updates
}

const pickClientFields = (input: Updates): Updates => {
    if (input.savedAddresses === undefined) return {}

    const addresses = input.savedAddresses
    if (!Array.isArray(addresses) || addresses.length > MAX_SAVED_ADDRESSES) {
        throw ApiError.badRequest(`You can save up to ${MAX_SAVED_ADDRESSES} addresses`)
    }

    return {
        savedAddresses: addresses.map((address) => {
            const { label, location } = (address ?? {}) as { label?: unknown; location?: unknown }
            const trimmed = typeof label === 'string' ? label.trim() : ''

            if (trimmed.length === 0 || trimmed.length > MAX_ADDRESS_LABEL_LENGTH) {
                throw ApiError.badRequest(`Address label must be 1 to ${MAX_ADDRESS_LABEL_LENGTH} characters`)
            }

            return { label: trimmed, location: toGeoPoint(location) }
        }),
    }
}

export const updateProfile = async (userId: string, role: UserRole, body: unknown) => {
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        throw ApiError.badRequest('Invalid request body')
    }

    const input = body as Updates
    if ('email' in input) throw ApiError.badRequest('Email cannot be changed')

    const updates = {
        ...pickSharedFields(input),
        ...(role === 'provider' ? pickProviderFields(input) : pickClientFields(input)),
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