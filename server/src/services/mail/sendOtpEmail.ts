import { OTP_EXPIRY_MINUTES, type OtpPurpose } from '@/constants/otp.js'
import { sendMail } from './sendMail.js'

const COPY: Record<OtpPurpose, { subject: string; intro: string }> = {
    verify_email: {
        subject: 'Verify your ServFlow email',
        intro: 'Use this code to verify your email address.',
    },
    reset_password: {
        subject: 'Reset your ServFlow password',
        intro: 'Use this code to reset your password.',
    },
}

export const sendOtpEmail = (to: string, code: string, purpose: OtpPurpose): Promise<void> => {
    const { subject, intro } = COPY[purpose]
    const expiry = `It expires in ${OTP_EXPIRY_MINUTES} minutes. If you did not request this, ignore this email.`

    return sendMail({
        to,
        subject,
        text: `${intro}\n\nYour code: ${code}\n\n${expiry}`,
        html: `<p>${intro}</p><p style="font-size:24px;letter-spacing:4px"><b>${code}</b></p><p>${expiry}</p>`,
    })
}