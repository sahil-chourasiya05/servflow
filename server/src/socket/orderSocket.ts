import { getIO } from '@/config/socket.js'
import { SOCKET_EVENTS } from '@/socket/events.js'
import type { OrderUpdatedPayload } from '@/types/index.js'

export const emitOrderUpdated = (userId: string, payload: OrderUpdatedPayload): void => {
    getIO().to(userId).emit(SOCKET_EVENTS.ORDER_UPDATED, payload)
}