import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSocket } from '@/hooks/useSocket'
import { SOCKET_EVENTS } from '@/socket/events'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchActivity, markActivitySeen } from '@/store/slices/activitySlice'

type ActivityEvent = typeof SOCKET_EVENTS.NEW_BID | typeof SOCKET_EVENTS.BID_ACCEPTED

export function useActivityDot(sectionPath: string, event: ActivityEvent) {
    const { socket } = useSocket()
    const { pathname } = useLocation()
    const dispatch = useAppDispatch()
    const hasNew = useAppSelector((state) => state.activity.hasNew)
    const isViewing = pathname.startsWith(sectionPath)

    useEffect(() => {
        const sync = () => {
            if (isViewing) {
                void dispatch(markActivitySeen())
            } else {
                void dispatch(fetchActivity())
            }
        }

        sync()
        socket.on(event, sync)
        socket.on('connect', sync)

        return () => {
            socket.off(event, sync)
            socket.off('connect', sync)
        }
    }, [socket, event, isViewing, dispatch])

    return hasNew && !isViewing
}