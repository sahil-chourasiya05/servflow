import { useCallback, useEffect, useState } from 'react'
import { useSocket } from '@/hooks/useSocket'
import { SOCKET_EVENTS } from '@/socket/events'
import { getOrderMessages, sendOrderMessage } from '@/services/chatService'
import type { ChatMessage } from '@/types/chat.types'

const mergeMessages = (current: ChatMessage[], incoming: ChatMessage[]): ChatMessage[] => {
    const byId = new Map(current.map((message) => [message.id, message]))
    incoming.forEach((message) => byId.set(message.id, message))

    return [...byId.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export function useOrderChat(orderId: string) {
    const { socket } = useSocket()
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    const loadHistory = useCallback(() => {
        getOrderMessages(orderId)
            .then((history) => {
                setMessages((current) => mergeMessages(current, history))
                setError('')
            })
            .catch((err) => setError(err instanceof Error ? err.message : 'Could not load messages'))
            .finally(() => setIsLoading(false))
    }, [orderId])

    useEffect(() => {
        const onMessage = (message: ChatMessage) => {
            if (message.orderId === orderId) {
                setMessages((current) => mergeMessages(current, [message]))
            }
        }

        socket.on(SOCKET_EVENTS.MESSAGE_NEW, onMessage)
        socket.on('connect', loadHistory)

        loadHistory()

        return () => {
            socket.off(SOCKET_EVENTS.MESSAGE_NEW, onMessage)
            socket.off('connect', loadHistory)
        }
    }, [socket, orderId, loadHistory])

    const send = useCallback(
        async (text: string) => {
            const message = await sendOrderMessage(orderId, text)
            setMessages((current) => mergeMessages(current, [message]))
        },
        [orderId]
    )

    return { messages, isLoading, error, send }
}