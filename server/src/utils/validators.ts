import { isServiceCategory, type ServiceCategory } from '@/constants/categories.js'
import { ApiError } from '@/utils/ApiError.js'
import { env } from '@/config/env.js'

export function assertValidCategory(category: unknown): asserts category is ServiceCategory {
    if (!isServiceCategory(category)) {
        throw ApiError.badRequest('Invalid category')
    }
}

export const assertValidCoordinates = (longitude: unknown, latitude: unknown): void => {
    const isValidLongitude =
        typeof longitude === 'number' &&
        Number.isFinite(longitude) &&
        longitude >= -180 &&
        longitude <= 180

    const isValidLatitude =
        typeof latitude === 'number' &&
        Number.isFinite(latitude) &&
        latitude >= -90 &&
        latitude <= 90

    if (!isValidLongitude || !isValidLatitude) {
        throw ApiError.badRequest('Invalid location')
    }
}

export const assertValidRadius = (radiusKm: unknown): void => {
    if (
        typeof radiusKm !== 'number' ||
        !Number.isFinite(radiusKm) ||
        radiusKm < 1 ||
        radiusKm > 50
    ) {
        throw ApiError.badRequest('Radius must be between 1 and 50 km')
    }
}

export const assertValidPhotoUrl = (photoUrl: unknown): void => {
    if (photoUrl === undefined || photoUrl === null || photoUrl === '') return

    const allowedPrefix = `https://res.cloudinary.com/${env.CLOUDINARY.cloudName}/`

    if (typeof photoUrl !== 'string' || photoUrl.length > 500 || !photoUrl.startsWith(allowedPrefix)) {
        throw ApiError.badRequest('Invalid photo')
    }
}

export const normalizeEmail = (email: unknown): string => {
    if (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email.trim())) {
        throw ApiError.badRequest('Enter a valid email address')
    }

    return email.trim().toLowerCase()
}

export const assertValidGeoPoint = (point: unknown): void => {
    const candidate = point as { type?: unknown; coordinates?: unknown } | null

    if (
        typeof candidate !== 'object' ||
        candidate === null ||
        candidate.type !== 'Point' ||
        !Array.isArray(candidate.coordinates) ||
        candidate.coordinates.length !== 2
    ) {
        throw ApiError.badRequest('Invalid location')
    }

    assertValidCoordinates(candidate.coordinates[0], candidate.coordinates[1])
}

export const parseQueryNumber = (value: unknown): number =>
    typeof value === 'string' && value.trim() !== '' ? Number(value) : NaN