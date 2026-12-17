import { useContext } from 'react'
import { NotificationsContext } from '@/context/NotificationsContext'

export function useChatUnread() {
    const ctx = useContext(NotificationsContext)
    if (!ctx) {
        throw new Error('useChatUnread must be used inside <NotificationsProvider>')
    }
    return ctx
}