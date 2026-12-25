import { Request, Response } from 'express'
import { User } from '@/models/User.js'
import { getActivity } from '@/services/activity/getActivity.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { asyncHandler } from '@/utils/asyncHandler.js'

export const getMyActivity = asyncHandler(async (req: Request, res: Response) => {
    const hasNew = await getActivity(req.user!.id, req.user!.role)

    res.status(200).json(new ApiResponse(200, 'Activity fetched', { hasNew }))
})

export const markActivitySeen = asyncHandler(async (req: Request, res: Response) => {
    await User.updateOne({ _id: req.user!.id }, { activitySeenAt: new Date() })

    res.status(200).json(new ApiResponse(200, 'Activity marked as seen'))
})