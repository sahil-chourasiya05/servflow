import { FEE_THRESHOLD, HIGH_PLATFORM_FEE, LOW_PLATFORM_FEE } from '@/constants/payment.js'
import { Client } from '@/models/Client.js'

export const isClientSubscribed = async (clientId: string): Promise<boolean> => {
    const client = await Client.findById(clientId).select('subscriptionExpiresAt')

    return Boolean(client?.subscriptionExpiresAt && client.subscriptionExpiresAt > new Date())
}

export const getPlatformFee = (amount: number, isSubscribed: boolean): number => {
    if (isSubscribed) return 0

    return amount <= FEE_THRESHOLD ? LOW_PLATFORM_FEE : HIGH_PLATFORM_FEE
}