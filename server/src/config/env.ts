import dotenv from 'dotenv'
import path from 'node:path'

dotenv.config({
    path: path.resolve(process.cwd(), '.env')
})

const getEnv = (key: string, defaultValue?: string): string => {
    const value = process.env[key] ?? defaultValue
    if (!value) {
        console.error(`[Config Error]: Missing required environment variable: ${key}`)
        process.exit(1)
    }
    return value
}

export const env = {
    PORT: Number(getEnv('PORT', '5000')),
    NODE_ENV: getEnv('NODE_ENV', 'development'),
    CLIENT_ORIGIN: getEnv('CLIENT_ORIGIN', 'http://localhost:5173'),
    JWT_SECRET: getEnv('JWT_SECRET'),
    MONGO_URI: getEnv('DATABASE_URL'),
    RAZORPAY: {
        keyId: getEnv('RAZORPAY_KEY_ID'),
        keySecret: getEnv('RAZORPAY_KEY_SECRET'),
    },
    AI: {
        url: process.env.AI_API_URL ?? '',
        key: process.env.AI_API_KEY ?? '',
        model: process.env.AI_MODEL ?? '',
    },
    CLOUDINARY: {
        cloudName: getEnv('CLOUDINARY_CLOUD_NAME'),
        apiKey: getEnv('CLOUDINARY_API_KEY'),
        apiSecret: getEnv('CLOUDINARY_API_SECRET'),
    },
    SMTP: {
        host: getEnv('SMTP_HOST'),
        port: Number(getEnv('SMTP_PORT', '465')),
        user: getEnv('SMTP_USER'),
        pass: getEnv('SMTP_PASS'),
        from: getEnv('MAIL_FROM'),
    },
}