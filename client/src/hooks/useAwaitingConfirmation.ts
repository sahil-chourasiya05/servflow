import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CLIENT_ORDERS_PATH } from '@/constants/routes'
import { useSocket } from '@/hooks/useSocket'
import { getMyOrders } from '@/services/orderService'
import { SOCKET_EVENTS } from '@/socket/events'

export function useAwaitingConfirmation() {
    const { socket } = useSocket()
    const { pathname } = useLocation()
    const [hasPending, setHasPending] = useState(false)
    const isViewing = pathname.startsWith(CLIENT_ORDERS_PATH)

    useEffect(() => {
        if (isViewing) return
        let cancelled = false

        const sync = () => {
            getMyOrders()
                .then((orders) => {
                    if (!cancelled) {
                        setHasPending(orders.some((order) => order.status === 'awaiting_client_confirmation'))
                    }
                })
                .catch(() => { })
        }

        sync()
        socket.on(SOCKET_EVENTS.ORDER_UPDATED, sync)

        return () => {
            cancelled = true
            socket.off(SOCKET_EVENTS.ORDER_UPDATED, sync)
        }
    }, [socket, pathname, isViewing])

    return hasPending && !isViewing
}