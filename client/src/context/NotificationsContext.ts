import { createContext } from 'react'

export interface NotificationsContextValue {
    unreadCount: number
    refreshUnread: () => Promise<void>
    setActiveChat: (orderId: string | null) => void
}

export const NotificationsContext = createContext<NotificationsContextValue | null>(null)