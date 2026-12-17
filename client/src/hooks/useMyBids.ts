import { useCallback, useEffect, useState } from 'react'
import { useSocket } from '@/hooks/useSocket'
import { SOCKET_EVENTS } from '@/socket/events'
import { getMyBids } from '@/services/bidService'
import type { MyBid } from '@/types/bid.types'

interface FetchResult {
    bids: MyBid[]
    error: string
}

export function useMyBids() {
    const { socket } = useSocket()
    const [reloadToken, setReloadToken] = useState(0)
    const [result, setResult] = useState<FetchResult | null>(null)

    const reload = useCallback(() => setReloadToken((token) => token + 1), [])

    useEffect(() => {
        socket.on(SOCKET_EVENTS.BID_ACCEPTED, reload)
        socket.on(SOCKET_EVENTS.BID_REJECTED, reload)

        return () => {
            socket.off(SOCKET_EVENTS.BID_ACCEPTED, reload)
            socket.off(SOCKET_EVENTS.BID_REJECTED, reload)
        }
    }, [socket, reload])

    useEffect(() => {
        let cancelled = false

        getMyBids()
            .then((bids) => {
                if (!cancelled) setResult({ bids, error: '' })
            })
            .catch((err) => {
                if (!cancelled) {
                    setResult({
                        bids: [],
                        error: err instanceof Error ? err.message : 'Could not load bids',
                    })
                }
            })

        return () => {
            cancelled = true
        }
    }, [reloadToken])

    return {
        bids: result?.bids ?? [],
        isLoading: result === null,
        error: result?.error ?? '',
        reload,
    }
}