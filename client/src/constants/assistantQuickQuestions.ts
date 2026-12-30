import type { UserRole } from '@/types/auth.types'

export interface QuickQuestion {
    question: string
    answer: string
}

export const QUICK_QUESTIONS: Record<UserRole, QuickQuestion[]> = {
    client: [
        {
            question: 'How do I create a request?',
            answer: 'Choose a service category on Home, enter the issue, preferred time, and location, then submit. Bids will appear in My requests.',
        },
        {
            question: 'How does payment work?',
            answer: 'Click "Pay & accept" on a bid. Total = service fee + platform fee (₹40 up to ₹1000, ₹60 above that). With a subscription, the platform fee is ₹0.',
        },
        {
            question: 'When do I get a refund?',
            answer: 'If an order is canceled before the job starts, the full amount—including the platform fee—is refunded.',
        },
        {
            question: 'What is the Start OTP?',
            answer: 'It is visible in My orders. Share it with the provider only when they arrive to start the work.',
        },
    ],
    provider: [
        {
            question: 'How do I place a bid?',
            answer: 'Open a request on Home, enter your price (including any travel fee) and visit time, then submit your bid.',
        },
        {
            question: 'How do I start a job?',
            answer: 'Click "Start job" in My jobs and enter the OTP provided by the client.',
        },
        {
            question: 'When will I get paid?',
            answer: 'Once the client confirms completion, your earnings move to "Ready for settlement." Bank payouts are not enabled yet.',
        },
        {
            question: 'What if the client does not confirm?',
            answer: 'A reminder is sent after 24 hours and a review flag is added at 48 hours. Funds are not released automatically.',
        },
    ],
}