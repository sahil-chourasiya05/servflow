import { useCallback, useEffect, useState } from 'react'
import { useSocket } from '@/hooks/useSocket'
import { SOCKET_EVENTS } from '@/socket/events'
import { getMyRequests } from '@/services/requestService'
import type { MyRequest } from '@/types/request.types'

interface FetchResult {
    requests: MyRequest[]
    error: string
}

export function useMyRequests() {
    const { socket } = useSocket()
    const [reloadToken, setReloadToken] = useState(0)
    const [result, setResult] = useState<FetchResult | null>(null)

    const reload = useCallback(() => setReloadToken((token) => token + 1), [])

    useEffect(() => {
        socket.on(SOCKET_EVENTS.NEW_BID, reload)

        return () => {
            socket.off(SOCKET_EVENTS.NEW_BID, reload)
        }
    }, [socket, reload])

    useEffect(() => {
        let cancelled = false

        getMyRequests()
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