import { useCallback, useEffect, useState } from 'react'
import { useSocket } from '@/hooks/useSocket'
import { SOCKET_EVENTS } from '@/socket/events'
import { getRequestBids } from '@/services/bidService'
import type { RequestBid } from '@/types/bid.types'
import type { BidEventPayload } from '@/types/socket.types'

interface FetchResult {
    requestId: string
    bids: RequestBid[]
    error: string
}

export function useRequestBids(requestId: string) {
    const { socket } = useSocket()
    const [reloadToken, setReloadToken] = useState(0)
    const [result, setResult] = useState<FetchResult | null>(null)

    const reload = useCallback(() => setReloadToken((token) => token + 1), [])

    useEffect(() => {
        const onNewBid = (payload: BidEventPayload) => {
            if (payload.requestId === requestId) reload()
        }

        socket.on(SOCKET_EVENTS.NEW_BID, onNewBid)
        return () => {
            socket.off(SOCKET_EVENTS.NEW_BID, onNewBid)
        }
    }, [socket, requestId, reload])

    useEffect(() => {
        let cancelled = false

        getRequestBids(requestId)
            .then((bids) => {
                if (!cancelled) setResult({ requestId, bids, error: '' })
            })
            .catch((err) => {
                if (!cancelled) {
                    setResult({
                        requestId,
                        bids: [],
                        error: err instanceof Error ? err.message : 'Could not load bids',
                    })
                }
            })

        return () => {
            cancelled = true
        }
    }, [requestId, reloadToken])

    const isCurrent = result?.requestId === requestId

    return {
        bids: isCurrent ? result.bids : [],
        isLoading: !isCurrent,
        error: isCurrent ? result.error : '',
        reload,
    }
}