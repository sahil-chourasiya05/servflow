import { Request, Response } from 'express'
import { asyncHandler } from '@/utils/asyncHandler.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { updateOrderStatus, type OrderAction } from '@/services/order/updateOrderStatus.js'
import { getMyOrders } from '@/services/order/getMyOrders.js'


const SUCCESS_MESSAGES: Record<OrderAction, string> = {
    start: 'Order started',
    complete: 'Order completed',
    cancel: 'Order cancelled',
}

const changeStatus = (action: OrderAction) =>
    asyncHandler(async (req: Request, res: Response) => {
        const order = await updateOrderStatus({
            orderId: req.params.orderId as string,
            userId: req.user!.id,
            action,
            otp: req.body?.otp,
        })

        res.status(200).json(new ApiResponse(200, SUCCESS_MESSAGES[action], order))
    })

export const listMyOrders = asyncHandler(async (req: Request, res: Response) => {
    const orders = await getMyOrders(req.user!.id, req.user!.role)

    res.status(200).json(new ApiResponse(200, 'Orders fetched successfully', orders))
})

export const startOrder = changeStatus('start')
export const completeOrder = changeStatus('complete')
export const cancelOrder = changeStatus('cancel')