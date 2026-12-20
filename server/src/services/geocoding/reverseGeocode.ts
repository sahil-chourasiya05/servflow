import { env } from '@/config/env.js'
import {
    GEOCODE_CACHE_MAX_ENTRIES,
    GEOCODE_MIN_GAP_MS,
    GEOCODE_TIMEOUT_MS,
    NOMINATIM_REVERSE_URL,
} from '@/constants/geocoding.js'

const AREA_KEYS = ['suburb', 'neighbourhood', 'quarter', 'village', 'hamlet']
const CITY_KEYS = ['city', 'town', 'municipality', 'county', 'state_district']

const cache = new Map<string, string>()
let queue: Promise<unknown> = Promise.resolve()
let lastCallAt = 0

const MAX_PENDING = 15
let pending = 0

const schedule = <T>(task: () => Promise<T>): Promise<T> => {
    if (pending >= MAX_PENDING) return Promise.reject(new Error('Geocoder queue is full'))
    pending += 1
    const run = queue.then(async () => {
        const wait = lastCallAt + GEOCODE_MIN_GAP_MS - Date.now()
        if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait))

        lastCallAt = Date.now()
        return task()
    })

    queue = run.catch(() => undefined).finally(() => {
        pending -= 1
    })
    return run
}

const pick = (address: Record<string, string>, keys: string[]) =>
    keys.map((key) => address[key]).find(Boolean)

const formatAddress = (address: Record<string, string>): string | null => {
    const parts = [pick(address, AREA_KEYS), pick(address, CITY_KEYS), address.state].filter(
        (part): part is string => Boolean(part)
    )

    return parts.length > 0 ? [...new Set(parts)].join(', ') : null
}

export const reverseGeocode = async (longitude: number, latitude: number): Promise<string | null> => {
    const key = `${latitude.toFixed(4)},${longitude.toFixed(4)}`
    const cached = cache.get(key)
    if (cached) return cached

    try {
        const address = await schedule(async () => {
            const url = new URL(NOMINATIM_REVERSE_URL)
            url.search = new URLSearchParams({
                format: 'jsonv2',
                lat: String(latitude),
                lon: String(longitude),
                zoom: '16',
                addressdetails: '1',
                'accept-language': 'en',
            }).toString()

            const response = await fetch(url, {
                headers: { 'User-Agent': `ServFlow/1.0 (${env.SMTP.user})`, Accept: 'application/json' },
                signal: AbortSignal.timeout(GEOCODE_TIMEOUT_MS),
            })
            if (!response.ok) throw new Error(`Geocoder responded with ${response.status}`)

            const data = (await response.json()) as { address?: Record<string, string> }
            return data.address ? formatAddress(data.address) : null
        })

        if (address) {
            if (cache.size >= GEOCODE_CACHE_MAX_ENTRIES) cache.delete(cache.keys().next().value as string)
            cache.set(key, address)
        }

        return address
    } catch (error) {
        console.warn('Reverse geocoding failed:', error instanceof Error ? error.message : error)
        return null
    }
}