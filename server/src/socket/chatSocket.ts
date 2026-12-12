import { getIO } from '@/config/socket.js'
import { SOCKET_EVENTS } from '@/socket/events.js'
import type { NewMessagePayload } from '@/types/index.js'

export const emitNewMessage = (
    clientId: string,
    providerId: string,
    payload: NewMessagePayload
): void => {
    getIO().to(clientId).to(providerId).emit(SOCKET_EVENTS.MESSAGE_NEW, payload)
}