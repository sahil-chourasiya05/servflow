import { useCallback, useEffect, useState } from 'react'
import { useSocket } from '@/hooks/useSocket'
import { SOCKET_EVENTS } from '@/socket/events'
import { getMyOrders } from '@/services/orderService'
import type { Order } from '@/types/order.types'
import { useChatUnread } from '@/hooks/useChatUnread'

interface FetchResult {
    orders: Order[]
    error: string
}

export function useOrders() {
    const { socket } = useSocket()
    const [reloadToken, setReloadToken] = useState(0)
    const [result, setResult] = useState<FetchResult | null>(null)
    const { unreadCount } = useChatUnread()

    const reload = useCallback(() => setReloadToken((token) => token + 1), [])

    useEffect(() => {
        socket.on(SOCKET_EVENTS.ORDER_UPDATED, reload)
        socket.on(SOCKET_EVENTS.BID_ACCEPTED, reload)

        return () => {
            socket.off(SOCKET_EVENTS.ORDER_UPDATED, reload)
            socket.off(SOCKET_EVENTS.BID_ACCEPTED, reload)
        }
    }, [socket, reload])

    useEffect(() => {
        let cancelled = false

        getMyOrders()
            .then((orders) => {
                if (!cancelled) setResult({ orders, error: '' })
            })
            .catch((err) => {
                if (!cancelled) {
                    setResult({
                        orders: [],
                        error: err instanceof Error ? err.message : 'Could not load orders',
                    })
                }
            })

        return () => {
            cancelled = true
        }
    }, [reloadToken, unreadCount])

    return {
        orders: result?.orders ?? [],
        isLoading: result === null,
        error: result?.error ?? '',
        reload,
    }
}