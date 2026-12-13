import { Request, Response } from 'express'
import uploadOnCloudinary from '@/config/cloudinary.js'
import { REQUEST_PHOTO_FOLDER } from '@/constants/upload.js'
import { asyncHandler } from '@/utils/asyncHandler.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { ApiError } from '@/utils/ApiError.js'

export const uploadPhoto = asyncHandler(async (req: Request, res: Response) => {
    if (!req.file) throw ApiError.badRequest('Photo is required')

    const url = await uploadOnCloudinary(req.file.path, REQUEST_PHOTO_FOLDER)
    if (!url) throw ApiError.internal('Could not upload the photo')

    res.status(201).json(new ApiResponse(201, 'Photo uploaded', { url }))
})