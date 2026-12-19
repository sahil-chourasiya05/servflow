import { Request, Response } from 'express'
import { asyncHandler } from '@/utils/asyncHandler.js'
import { ApiResponse } from '@/utils/ApiResponse.js'
import { setAuthCookie, clearAuthCookie } from '@/utils/setAuthCookie.js'
import { registerUser } from '@/services/auth/register.js'
import { loginUser } from '@/services/auth/login.js'
import { getCurrentUser } from '@/services/auth/getCurrentUser.js'
import { verifyEmail } from '@/services/auth/verifyEmail.js'
import { resendVerification } from '@/services/auth/resendVerification.js'
import { forgotPassword } from '@/services/auth/forgotPassword.js'
import { resetPassword } from '@/services/auth/resetPassword.js'
import { updateProfile } from '@/services/auth/updateProfile.js'
import { changePassword } from '@/services/auth/changePassword.js'

export const register = asyncHandler(async (req: Request, res: Response) => {
    const result = await registerUser(req.body)

    res.status(201).json(
        new ApiResponse(201, 'Account created. Check your email for the verification code', result)
    )
})

export const login = asyncHandler(async (req: Request, res: Response) => {
    const result = await loginUser(req.body)
    setAuthCookie(res, result.token)
    res.status(200).json(new ApiResponse(200, 'Logged in successfully', result.user))
})

export const getMe = asyncHandler(async (req: Request, res: Response) => {
    const user = await getCurrentUser(req.user!.id)
    res.status(200).json(new ApiResponse(200, 'User fetched successfully', user))
})

export const logout = asyncHandler(async (req: Request, res: Response) => {
    clearAuthCookie(res)
    res.status(200).json(new ApiResponse(200, 'Logged out successfully'))
})

export const confirmEmail = asyncHandler(async (req: Request, res: Response) => {
    const result = await verifyEmail(req.body.email, req.body.otp)

    setAuthCookie(res, result.token)

    res.status(200).json(new ApiResponse(200, 'Email verified', result.user))
})

export const resendVerificationCode = asyncHandler(async (req: Request, res: Response) => {
    await resendVerification(req.body.email)

    res.status(200).json(new ApiResponse(200, 'If the account exists, a new code has been sent'))
})

export const requestPasswordReset = asyncHandler(async (req: Request, res: Response) => {
    await forgotPassword(req.body.email)

    res.status(200).json(new ApiResponse(200, 'If the account exists, a reset code has been sent'))
})

export const completePasswordReset = asyncHandler(async (req: Request, res: Response) => {
    await resetPassword(req.body.email, req.body.otp, req.body.newPassword)

    res.status(200).json(new ApiResponse(200, 'Password updated. You can log in now'))
})

export const updateMyProfile = asyncHandler(async (req: Request, res: Response) => {
    const user = await updateProfile(req.user!.id, req.user!.role, req.body)

    res.status(200).json(new ApiResponse(200, 'Profile updated', user))
})

export const changeMyPassword = asyncHandler(async (req: Request, res: Response) => {
    await changePassword(req.user!.id, req.body.currentPassword, req.body.newPassword)

    res.status(200).json(new ApiResponse(200, 'Password updated'))
})