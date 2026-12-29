import { useEffect } from 'react'
import { getCategoryLabel } from '@/constants/categories'
import { ORDER_STATUS_LABELS } from '@/constants/order'
import { useAuth, useSocket, useToast } from '@/hooks'
import { SOCKET_EVENTS } from '@/socket/events'
import type { NewRequestPayload, OrderUpdatedPayload } from '@/types/socket.types'

export function LiveToasts() {
    const { user } = useAuth()
    const { socket } = useSocket()
    const { showToast } = useToast()
    const role = user?.role

    useEffect(() => {
        if (!role) return

        const onOrderUpdated = (payload: OrderUpdatedPayload) =>
            showToast(
                role === 'client' && payload.status === 'awaiting_client_confirmation'
                    ? 'Please confirm the completed job in My orders'
                    : `Order is now ${ORDER_STATUS_LABELS[payload.status].toLowerCase()}`
            )

        const onNewRequest = (payload: NewRequestPayload) =>
            showToast(`New ${getCategoryLabel(payload.category).toLowerCase()} request nearby`)
        const onBidAccepted = () => showToast('Your bid was accepted. See My jobs.', 'success')
        const onBidRejected = () => showToast('A request you were sent is no longer available')
        const onNewBid = () => showToast('You received a new bid')

        socket.on(SOCKET_EVENTS.ORDER_UPDATED, onOrderUpdated)

        if (role === 'provider') {
            socket.on(SOCKET_EVENTS.NEW_REQUEST, onNewRequest)
            socket.on(SOCKET_EVENTS.BID_ACCEPTED, onBidAccepted)
            socket.on(SOCKET_EVENTS.BID_REJECTED, onBidRejected)
        } else {
            socket.on(SOCKET_EVENTS.NEW_BID, onNewBid)
        }

        return () => {
            socket.off(SOCKET_EVENTS.ORDER_UPDATED, onOrderUpdated)
            socket.off(SOCKET_EVENTS.NEW_REQUEST, onNewRequest)
            socket.off(SOCKET_EVENTS.BID_ACCEPTED, onBidAccepted)
            socket.off(SOCKET_EVENTS.BID_REJECTED, onBidRejected)
            socket.off(SOCKET_EVENTS.NEW_BID, onNewBid)
        }
    }, [role, socket, showToast])

    return null
}