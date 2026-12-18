import { useCallback, useEffect, useState } from 'react'

export function useCooldown(seconds: number, startActive = false) {
    const [endsAt, setEndsAt] = useState<number | null>(() =>
        startActive ? Date.now() + seconds * 1000 : null
    )
    const [now, setNow] = useState(() => Date.now())

    useEffect(() => {
        if (endsAt === null) return

        const timer = window.setInterval(() => {
            const current = Date.now()
            setNow(current)
            if (current >= endsAt) window.clearInterval(timer)
        }, 500)

        return () => window.clearInterval(timer)
    }, [endsAt])

    const start = useCallback(() => {
        setNow(Date.now())
        setEndsAt(Date.now() + seconds * 1000)
    }, [seconds])

    const remaining = endsAt === null ? 0 : Math.max(0, Math.ceil((endsAt - now) / 1000))

    return { remaining, start }
}