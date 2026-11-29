import { useCallback, useEffect, useState } from 'react'
import { useSocket } from '@/hooks/useSocket'
import { SOCKET_EVENTS } from '@/socket/events'
import { getIncomingRequests } from '@/services/requestService'
import type { IncomingRequest } from '@/types/request.types'

interface FetchResult {
    requests: IncomingRequest[]
    error: string
}

export function useProviderRequests() {
    const { socket } = useSocket()
    const [reloadToken, setReloadToken] = useState(0)
    const [result, setResult] = useState<FetchResult | null>(null)

    const reload = useCallback(() => setReloadToken((token) => token + 1), [])

    useEffect(() => {
        socket.on(SOCKET_EVENTS.NEW_REQUEST, reload)
        socket.on(SOCKET_EVENTS.BID_ACCEPTED, reload)
        socket.on(SOCKET_EVENTS.BID_REJECTED, reload)

        return () => {
            socket.off(SOCKET_EVENTS.NEW_REQUEST, reload)
            socket.off(SOCKET_EVENTS.BID_ACCEPTED, reload)
            socket.off(SOCKET_EVENTS.BID_REJECTED, reload)
        }
    }, [socket, reload])

    useEffect(() => {
        let cancelled = false

        getIncomingRequests()
            .then((requests) => {
                if (!cancelled) setResult({ requests, error: '' })
            })
            .catch((err) => {
                if (!cancelled) {
                    setResult({
                        requests: [],
                        error: err instanceof Error ? err.message : 'Could not load requests',
                    })
                }
            })

        return () => {
            cancelled = true
        }
    }, [reloadToken])

    return {
        requests: result?.requests ?? [],
        isLoading: result === null,
        error: result?.error ?? '',
        reload,
    }
}