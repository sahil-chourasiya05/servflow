import { ServiceRequest } from '@/models/ServiceRequest.js'
import { EXPIRY_JOB_INTERVAL_MS } from '@/constants/request.js'

export const expireOpenRequests = async (): Promise<number> => {
    const result = await ServiceRequest.updateMany(
        { status: 'open', expiresAt: { $lte: new Date() } },
        { status: 'expired' }
    )

    return result.modifiedCount
}

export const startExpireRequestsJob = (): void => {
    setInterval(() => {
        expireOpenRequests().catch((error) => console.error('Request expiry job failed:', error))
    }, EXPIRY_JOB_INTERVAL_MS).unref()
}

export const startJobs = (): void => {
    startExpireRequestsJob()
}