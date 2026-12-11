import { Request, Response } from 'express'
import { asyncHandler } from '@/utils/asyncHandler.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { sendMessage } from '@/services/chat/sendMessage.js'
import { getOrderMessages } from '@/services/chat/getOrderMessages.js'

export const listOrderMessages = asyncHandler(async (req: Request, res: Response) => {
    const messages = await getOrderMessages(req.params.orderId as string, req.user!.id)

    res.status(200).json(new ApiResponse(200, 'Messages fetched successfully', messages))
})

export const createOrderMessage = asyncHandler(async (req: Request, res: Response) => {
    const message = await sendMessage({
        orderId: req.params.orderId as string,
        userId: req.user!.id,
        text: req.body.text,
    })

    res.status(201).json(new ApiResponse(201, 'Message sent', message))
})