import { transporter } from '@/config/mailer.js'
import { env } from '@/config/env.js'
import { ApiError } from '@/utils/ApiError.js'

interface MailInput {
    to: string
    subject: string
    text: string
    html: string
}

export const sendMail = async ({ to, subject, text, html }: MailInput): Promise<void> => {
    try {
        await transporter.sendMail({ from: env.SMTP.from, to, subject, text, html })
    } catch (error) {
        console.error('Mail send failed:', error)
        throw ApiError.internal('Could not send the email. Please try again.')
    }
}