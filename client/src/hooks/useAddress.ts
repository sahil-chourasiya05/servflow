import { useEffect, useState } from 'react'
import { reverseGeocode } from '@/services/geocodeService'
import type { GeoPoint } from '@/types/auth.types'

interface FetchResult {
    key: string
    address: string | null
}

export function useAddress(location: GeoPoint | null) {
    const longitude = location?.coordinates[0]
    const latitude = location?.coordinates[1]
    const key = longitude === undefined || latitude === undefined ? null : `${longitude},${latitude}`

    const [result, setResult] = useState<FetchResult | null>(null)

    useEffect(() => {
        if (key === null || longitude === undefined || latitude === undefined) return

        let cancelled = false

        reverseGeocode(longitude, latitude)
            .then((address) => {
                if (!cancelled) setResult({ key, address })
            })
            .catch(() => {
                if (!cancelled) setResult({ key, address: null })
            })

        return () => {
            cancelled = true
        }
    }, [key, longitude, latitude])

    const isCurrent = key !== null && result?.key === key

    return {
        address: isCurrent ? result.address : null,
        isLoading: key !== null && !isCurrent,
    }
}