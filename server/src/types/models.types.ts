import type { BidStatus } from '@/constants/bid.js'
import { Document, Types } from 'mongoose'
import type { OrderStatus } from '@/constants/order.js'
import type { Schedule } from '@/utils/schedule.js'

export type UserRole = 'client' | 'provider'
export type RequestMode = 'direct' | 'broadcast'
export type RequestStatus = 'open' | 'closed' | 'expired' | 'cancelled'
import type { OtpPurpose } from '@/constants/otp.js'
import type { PaymentStatus } from '@/constants/payment.js'
import type { SubscriptionPlanId } from '@/constants/subscription.js'

export interface IUser extends Document {
    _id: Types.ObjectId
    name: string
    email: string
    password: string
    phone: string
    role: UserRole
    isActive: boolean
    emailVerified: boolean
    activitySeenAt?: Date
    createdAt: Date
    updatedAt: Date
    comparePassword(candidatePassword: string): Promise<boolean>
}
export interface IClient extends IUser {
    role: 'client'
    subscriptionExpiresAt?: Date
    savedAddresses?: {
        label: string
        address?: string
        location: {
            type: 'Point'
            coordinates: [number, number]
        }
    }[]
}
export interface IProvider extends IUser {
    role: 'provider'
    category: string
    travelFee: number
    isOnline: boolean
    lastSeenAt?: Date
    address?: string
    location: {
        type: 'Point'
        coordinates: [number, number]
    }
    ratingSum: number
    ratingCount: number
    bookingVersion?: number
}
export interface IServiceRequest extends Document {
    _id: Types.ObjectId
    client: Types.ObjectId
    category: string
    description: string
    photoUrl?: string
    mode: RequestMode
    targetProviders?: Types.ObjectId[]
    address?: string
    location: {
        type: 'Point'
        coordinates: [number, number]
    }
    status: RequestStatus
    schedule: Schedule
    expiresAt: Date
    createdAt: Date
    updatedAt: Date
}
export interface IBid extends Document {
    _id: Types.ObjectId
    request: Types.ObjectId
    provider: Types.ObjectId
    price: number
    scheduledAt: Date
    note?: string
    status: BidStatus
    createdAt: Date
    updatedAt: Date
}
export interface IOrder extends Document {
    _id: Types.ObjectId
    request: Types.ObjectId
    client: Types.ObjectId
    provider: Types.ObjectId
    bid: Types.ObjectId
    price: number
    scheduledAt: Date
    status: OrderStatus
    paymentStatus: PaymentStatus
    clientLastReadAt?: Date
    providerLastReadAt?: Date
    startedAt?: Date
    completedAt?: Date
    cancelledAt?: Date
    completionRequestedAt?: Date
    reminderSentAt?: Date
    reviewFlaggedAt?: Date
    disputedAt?: Date
    disputeReason?: string
    createdAt: Date
    updatedAt: Date
}
export interface IReview extends Document {
    _id: Types.ObjectId
    order: Types.ObjectId
    client: Types.ObjectId
    provider: Types.ObjectId
    rating: number
    comment?: string
    createdAt: Date
    updatedAt: Date
}
export interface IMessage extends Document {
    _id: Types.ObjectId
    order: Types.ObjectId
    sender: Types.ObjectId
    text: string
    createdAt: Date
    updatedAt: Date
}
export interface IOtp extends Document {
    _id: Types.ObjectId
    email: string
    purpose: OtpPurpose
    codeHash: string
    attempts: number
    sentAt: Date
    expiresAt: Date
}
export interface IPayment extends Document {
    _id: Types.ObjectId
    bid: Types.ObjectId
    request: Types.ObjectId
    client: Types.ObjectId
    provider: Types.ObjectId
    order?: Types.ObjectId
    serviceAmount: number
    platformFee: number
    totalAmount: number
    subscriptionApplied: boolean
    scheduledAt: Date
    holdUntil: Date
    razorpayOrderId: string
    razorpayPaymentId?: string
    status: PaymentStatus
    refundId?: string
    refundedAt?: Date
    createdAt: Date
    updatedAt: Date
}
export interface ISubscription extends Document {
    _id: Types.ObjectId
    client: Types.ObjectId
    plan: SubscriptionPlanId
    amount: number
    razorpayOrderId: string
    razorpayPaymentId?: string
    status: 'pending' | 'paid'
    startsAt?: Date
    expiresAt?: Date
}