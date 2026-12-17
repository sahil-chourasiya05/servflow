import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { NotificationsContext, type NotificationsContextValue } from '@/context/NotificationsContext'
import { useAuth } from '@/hooks/useAuth'
import { useSocket } from '@/hooks/useSocket'
import { useToast } from '@/hooks/useToast'
import { getUnreadCount } from '@/services/chatService'
import { SOCKET_EVENTS } from '@/socket/events'
import type { ChatMessage } from '@/types/chat.types'

export function NotificationsProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth()
    const { socket } = useSocket()
    const { showToast } = useToast()
    const userId = user?._id

    const [count, setCount] = useState(0)
    const activeChatRef = useRef<string | null>(null)

    const refreshUnread = useCallback(async () => {
        try {
            setCount(await getUnreadCount())
        } catch {
            // ignore
        }
    }, [])

    const setActiveChat = useCallback((orderId: string | null) => {
        activeChatRef.current = orderId
    }, [])

    useEffect(() => {
        if (!userId) return

        let ignore = false

        const syncInitialUnread = async () => {
            try {
                const nextCount = await getUnreadCount()
                if (!ignore) {
                    setCount(nextCount)
                }
            } catch {
                // ignore
            }
        }

        void syncInitialUnread()

        const onMessage = (message: ChatMessage) => {
            if (message.senderId === userId || activeChatRef.current === message.orderId) return

            showToast('New message on one of your orders')
            void refreshUnread()
        }

        socket.on(SOCKET_EVENTS.MESSAGE_NEW, onMessage)
        socket.on('connect', refreshUnread)

        return () => {
            ignore = true
            socket.off(SOCKET_EVENTS.MESSAGE_NEW, onMessage)
            socket.off('connect', refreshUnread)
        }
    }, [userId, socket, refreshUnread, showToast])

    const value = useMemo<NotificationsContextValue>(
        () => ({ unreadCount: userId ? count : 0, refreshUnread, setActiveChat }),
        [userId, count, refreshUnread, setActiveChat]
    )

    return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>
}