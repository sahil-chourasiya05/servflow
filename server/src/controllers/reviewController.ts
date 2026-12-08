import { Request, Response } from 'express'
import { asyncHandler } from '@/utils/asyncHandler.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { createReview } from '@/services/review/createReview.js'

export const reviewOrder = asyncHandler(async (req: Request, res: Response) => {
    const { rating, comment } = req.body

    const review = await createReview({
        orderId: req.params.orderId as string,
        clientId: req.user!.id,
        rating,
        comment,
    })

    res.status(201).json(new ApiResponse(201, 'Review submitted', review))
})