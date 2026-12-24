import type { Server } from 'socket.io'
import { SOCKET_EVENTS } from '@/socket/events.js'
import { UserRole } from './models.types.js'
import type { OrderStatus } from '@/constants/order.js'
import type { Schedule } from '@/utils/schedule.js'

export interface NewRequestPayload {
    requestId: string
    category: string
    description: string
    photoUrl?: string
    mode: 'direct' | 'broadcast'
    address?: string
    location: {
        type: 'Point'
        coordinates: [number, number]
    }
    schedule: Schedule
    createdAt: Date
}

export interface ServerToClientEvents {
    [SOCKET_EVENTS.NEW_REQUEST]: (payload: NewRequestPayload) => void
    [SOCKET_EVENTS.NEW_BID]: (payload: BidEventPayload) => void
    [SOCKET_EVENTS.BID_ACCEPTED]: (payload: BidEventPayload) => void
    [SOCKET_EVENTS.BID_REJECTED]: (payload: BidRejectedPayload) => void
    [SOCKET_EVENTS.ORDER_UPDATED]: (payload: OrderUpdatedPayload) => void
    [SOCKET_EVENTS.MESSAGE_NEW]: (payload: NewMessagePayload) => void
}

export interface ClientToServerEvents { }

export interface InterServerEvents { }

export interface SocketData {
    user: {
        id: string
        role: UserRole
    }
}

export type AppSocketServer = Server<
    ClientToServerEvents,
    ServerToClientEvents,
    InterServerEvents,
    SocketData
>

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

export interface NewMessagePayload {
    id: string
    orderId: string
    senderId: string
    text: string
    createdAt: Date
}