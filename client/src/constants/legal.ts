export interface InfoSection {
    heading: string
    body: string
}

export const ABOUT_SECTIONS: InfoSection[] = [
    { heading: 'What ServFlow does', body: 'ServFlow connects people who need a local service with providers nearby. You post a request, compare bids and book the one that suits you.' },
    { heading: 'For clients', body: 'Describe the job, choose a time, compare prices and pay when you accept a bid. A start OTP makes sure work begins only when you allow it.' },
    { heading: 'For providers', body: 'Go online when you are free, bid on nearby requests with your own price and visit time, and track your earnings.' },
    { heading: 'Demo project', body: 'ServFlow is a demonstration project. Payments run in test mode and no real money is collected.' },
]

export const TERMS_SECTIONS: InfoSection[] = [
    { heading: 'Demo service', body: 'ServFlow is a demonstration project. Payments run in test mode. Do not rely on it for real services or payments.' },
    { heading: 'Accounts', body: 'An account is either a client or a provider account. Give accurate details and keep your password private.' },
    { heading: 'Bookings', body: 'Providers set their own price and visit time. A booking is confirmed only after you pay for the bid you accept.' },
    { heading: 'Fees and subscription', body: 'The platform fee is ₹40 for a service fee up to ₹1000 and ₹60 above it. Clients with an active subscription pay no platform fee. Plans are ₹129 for 6 months and ₹199 for 1 year.' },
    { heading: 'Cancellation and refunds', body: 'Either side can cancel an order before the work starts, and a paid amount is refunded to the client. Once work has started, the order cannot be cancelled in the app.' },
    { heading: 'Completion and disputes', body: 'The client confirms when the job is done, or reports an issue. An order left unconfirmed may be flagged for review.' },
    { heading: 'Conduct', body: 'Do not misuse the chat, post false requests or reviews, or attempt to access another account.' },
]

export const PRIVACY_SECTIONS: InfoSection[] = [
    { heading: 'What we collect', body: 'Your name, email, phone number and role; addresses and locations you save or use; request descriptions and photos; bids, orders, reviews, chat messages and payment references. Providers also give their service category and travel fee. Passwords are stored only in hashed form.' },
    { heading: 'Why we use it', body: 'To create your account, match requests with nearby providers, run bookings and payments, and send verification and order emails.' },
    { heading: 'What the other party sees', body: 'When an order is booked, the client and provider can see the details needed to do the job, including name and phone number.' },
    { heading: 'Services we use', body: 'MongoDB Atlas stores data, Cloudinary stores photos, Razorpay handles test payments and OpenStreetMap turns coordinates into an area name.' },
    { heading: 'AI assistant', body: 'Messages you type to the assistant are sent to Google Gemini. On its free tier, Google may review them, so do not share personal details or OTPs.' },
    { heading: 'Cookies and storage', body: 'A login cookie keeps you signed in for up to 7 days. Your light or dark theme choice is saved in your browser.' },
    { heading: 'Deleting your account', body: 'Self-service account deletion is not available yet. Avoid entering data you would not want stored in a demo.' },
]