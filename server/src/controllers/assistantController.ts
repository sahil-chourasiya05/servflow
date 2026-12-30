import type { Request, Response } from 'express'
import { askAssistant } from '@/services/assistant/askAssistant.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { asyncHandler } from '@/utils/asyncHandler.js'

export const chatWithAssistant = asyncHandler(async (req: Request, res: Response) => {
    const reply = await askAssistant(req.user!.role, req.body?.messages)
    res.status(200).json(new ApiResponse(200, 'Reply generated', { reply }))
})