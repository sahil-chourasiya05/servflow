import {
    CONFIRMATION_JOB_INTERVAL_MS,
    CONFIRMATION_REMINDER_MS,
    CONFIRMATION_REVIEW_MS,
} from '@/constants/order.js'
import { Order } from '@/models/Order.js'
import { User } from '@/models/User.js'
import { sendMail } from '@/services/mail/sendMail.js'
import { emitOrderUpdated } from '@/socket/orderSocket.js'

const notifyOverdue = async (
    field: 'reminderSentAt' | 'reviewFlaggedAt',
    delay: number,
    message: string
): Promise<void> => {
    const filter = { status: 'awaiting_client_confirmation' as const, [field]: { $exists: false } }

    const orders = await Order.find({
        ...filter,
        completionRequestedAt: { $lte: new Date(Date.now() - delay) },
    }).limit(50)

    for (const order of orders) {
        const claimed = await Order.updateOne({ _id: order._id, ...filter }, { [field]: new Date() })
        if (claimed.modifiedCount === 0) continue

        const payload = {
            orderId: order._id.toString(),
            requestId: order.request.toString(),
            status: order.status,
        }
        emitOrderUpdated(order.client.toString(), payload)
        emitOrderUpdated(order.provider.toString(), payload)

        const client = await User.findById(order.client).select('email')
        if (!client) continue

        await sendMail({
            to: client.email,
            subject: 'ServFlow: please confirm your completed job',
            text: message,
            html: `<p>${message}</p>`,
        }).catch((error) => console.error('Confirmation reminder failed:', error))
    }
}

export const checkPendingConfirmations = async (): Promise<void> => {
    await notifyOverdue(
        'reminderSentAt',
        CONFIRMATION_REMINDER_MS,
        'Your provider is waiting for you to confirm the job. Open My orders to confirm it or report an issue.'
    )
    await notifyOverdue(
        'reviewFlaggedAt',
        CONFIRMATION_REVIEW_MS,
        'Your job is still unconfirmed and is now under review. The provider payment stays on hold until you confirm.'
    )
}

export const startConfirmationReminderJob = (): void => {
    setInterval(() => {
        checkPendingConfirmations().catch((error) => console.error('Confirmation job failed:', error))
    }, CONFIRMATION_JOB_INTERVAL_MS).unref()
}