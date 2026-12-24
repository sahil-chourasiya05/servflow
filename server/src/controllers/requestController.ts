import { Request, Response } from 'express'
import { asyncHandler } from '@/utils/asyncHandler.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { createServiceRequest, getIncomingRequests } from '@/services/requestService.js'
import { getMyRequests } from '@/services/request/getMyRequests.js'
import { cancelRequest } from '@/services/request/cancelRequest.js'

export const createRequest = asyncHandler(async (req: Request, res: Response) => {
    const { category, description, mode, targetProviders, longitude, latitude, radiusKm, photoUrl, schedule } =
        req.body

    const request = await createServiceRequest({
        clientId: req.user!.id,
        category,
        description,
        mode,
        targetProviders,
        longitude,
        latitude,
        radiusKm,
        photoUrl,
        schedule,
    })

    res.status(201).json(new ApiResponse(201, 'Service request created successfully', request))
})

export const listIncomingRequests = asyncHandler(async (req: Request, res: Response) => {
    const requests = await getIncomingRequests(req.user!.id)

    res.status(200).json(new ApiResponse(200, 'Incoming requests fetched successfully', requests))
})

export const listMyRequests = asyncHandler(async (req: Request, res: Response) => {
    const requests = await getMyRequests(req.user!.id)

    res.status(200).json(new ApiResponse(200, 'Requests fetched successfully', requests))
})

export const cancelMyRequest = asyncHandler(async (req: Request, res: Response) => {
    const request = await cancelRequest(req.params.requestId as string, req.user!.id)

    res.status(200).json(new ApiResponse(200, 'Request cancelled', request))
})
