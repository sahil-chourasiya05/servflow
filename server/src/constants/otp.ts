export const OTP_PURPOSES = ['verify_email', 'reset_password'] as const

export type OtpPurpose = (typeof OTP_PURPOSES)[number]

export const OTP_LENGTH = 6
export const OTP_EXPIRY_MINUTES = 10
export const OTP_MAX_ATTEMPTS = 5
export const OTP_RESEND_COOLDOWN_SECONDS = 60