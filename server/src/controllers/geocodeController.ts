import { Request, Response } from 'express'
import { reverseGeocode } from '@/services/geocoding/reverseGeocode.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { asyncHandler } from '@/utils/asyncHandler.js'
import { assertValidCoordinates, parseQueryNumber } from '@/utils/validators.js'

export const reverseGeocodeLocation = asyncHandler(async (req: Request, res: Response) => {
    const longitude = parseQueryNumber(req.query.longitude)
    const latitude = parseQueryNumber(req.query.latitude)

    assertValidCoordinates(longitude, latitude)

    const address = await reverseGeocode(longitude, latitude)

    res.status(200).json(new ApiResponse(200, 'Address fetched', { address }))
})