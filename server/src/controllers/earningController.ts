import { Request, Response } from 'express'
import { getEarnings } from '@/services/earnings/getEarnings.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { asyncHandler } from '@/utils/asyncHandler.js'

export const getMyEarnings = asyncHandler(async (req: Request, res: Response) => {
    const earnings = await getEarnings(req.user!.id)

    res.status(200).json(new ApiResponse(200, 'Earnings fetched successfully', earnings))
})