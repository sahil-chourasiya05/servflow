import { getIO } from '@/config/socket.js'
import { Provider } from '@/models/Provider.js'
import { PRESENCE_JOB_INTERVAL_MS, PROVIDER_ONLINE_TIMEOUT_MS } from '@/constants/provider.js'

export const syncProviderPresence = async (): Promise<void> => {
    const now = new Date()

    const sockets = await getIO().fetchSockets()
    const connectedIds = [
        ...new Set(
            sockets
                .filter((socket) => socket.data.user.role === 'provider')
                .map((socket) => socket.data.user.id)
        ),
    ]

    if (connectedIds.length > 0) {
        await Provider.updateMany({ _id: { $in: connectedIds } }, { lastSeenAt: now })
    }

    const cutoff = new Date(now.getTime() - PROVIDER_ONLINE_TIMEOUT_MS)

    await Provider.updateMany(
        {
            isOnline: true,
            $or: [{ lastSeenAt: { $lte: cutoff } }, { lastSeenAt: { $exists: false } }],
        },
        { isOnline: false }
    )
}

export const startProviderPresenceJob = (): void => {
    setInterval(() => {
        syncProviderPresence().catch((error) => console.error('Provider presence job failed:', error))
    }, PRESENCE_JOB_INTERVAL_MS).unref()
}

export const startJobs = (): void => {
    startProviderPresenceJob()
}