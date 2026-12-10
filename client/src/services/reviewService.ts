import api from '@/services/api'
import type { SubmitReviewInput } from '@/types/review.types'

export const submitReview = async (orderId: string, input: SubmitReviewInput): Promise<void> => {
    await api.post(`/orders/${orderId}/review`, input)
}