import type { CheckoutDetails, CheckoutResult } from '@/types/payment.types'

const SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js'

interface RazorpayResponse {
    razorpay_order_id: string
    razorpay_payment_id: string
    razorpay_signature: string
}

interface RazorpayOptions {
    key: string
    order_id: string
    amount: number
    currency: 'INR'
    name: string
    description: string
    prefill: { name?: string; email?: string; contact?: string }
    handler: (response: RazorpayResponse) => void
    modal: { ondismiss: () => void }
}

declare global {
    interface Window {
        Razorpay?: new (options: RazorpayOptions) => { open: () => void }
    }
}

let loading: Promise<void> | null = null

const loadCheckout = (): Promise<void> => {
    if (window.Razorpay) return Promise.resolve()

    loading ??= new Promise((resolve, reject) => {
        const script = document.createElement('script')
        script.src = SCRIPT_URL
        script.onload = () => resolve()
        script.onerror = () => {
            loading = null
            script.remove()
            reject(new Error('Could not load the payment window. Check your connection.'))
        }
        document.body.appendChild(script)
    })

    return loading
}

export const openCheckout = async (
    details: Pick<CheckoutDetails, 'keyId' | 'razorpayOrderId' | 'amount'>,
    prefill: RazorpayOptions['prefill'],
    description = 'Service booking'
): Promise<CheckoutResult | null> => {
    await loadCheckout()

    return new Promise((resolve, reject) => {
        if (!window.Razorpay) {
            reject(new Error('Payment window is not available'))
            return
        }

        new window.Razorpay({
            key: details.keyId,
            order_id: details.razorpayOrderId,
            amount: details.amount,
            currency: 'INR',
            name: 'ServFlow',
            description,
            prefill,
            handler: (response) =>
                resolve({
                    razorpayOrderId: response.razorpay_order_id,
                    razorpayPaymentId: response.razorpay_payment_id,
                    razorpaySignature: response.razorpay_signature,
                }),
            modal: { ondismiss: () => resolve(null) },
        }).open()
    })
}