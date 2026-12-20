import { SOCKET_EVENTS } from '@/socket/events'
import type { GeoPoint } from '@/types/auth.types'
import type { OrderStatus } from '@/types/order.types'
import type { ChatMessage } from '@/types/chat.types'

export interface NewRequestPayload {
    requestId: string
    category: string
    description: string
    photoUrl?: string
    address?: string
    mode: 'direct' | 'broadcast'
    location: GeoPoint
    createdAt: string
}

export interface ServerToClientEvents {
    [SOCKET_EVENTS.NEW_REQUEST]: (payload: NewRequestPayload) => void
    [SOCKET_EVENTS.NEW_BID]: (payload: BidEventPayload) => void
    [SOCKET_EVENTS.BID_ACCEPTED]: (payload: BidEventPayload) => void
    [SOCKET_EVENTS.BID_REJECTED]: (payload: BidRejectedPayload) => void
    [SOCKET_EVENTS.ORDER_UPDATED]: (payload: OrderUpdatedPayload) => void
    [SOCKET_EVENTS.MESSAGE_NEW]: (payload: ChatMessage) => void
}

export type ClientToServerEvents = Record<never, never>

export interface BidEventPayload {
    requestId: string
    bidId: string
}

export interface BidRejectedPayload {
    requestId: string
}

export interface OrderUpdatedPayload {
    orderId: string
    requestId: string
    status: OrderStatus
}