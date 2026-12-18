import axios, { type AxiosError } from 'axios'

export class ApiRequestError extends Error {
    status?: number
    code?: string

    constructor(message: string, status?: number, code?: string) {
        super(message)
        this.name = 'ApiRequestError'
        this.status = status
        this.code = code
    }
}

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
})

api.interceptors.response.use(
    (res) => res,
    (error: AxiosError<{ message?: string; errors?: { code?: string } }>) =>
        Promise.reject(
            new ApiRequestError(
                error.response?.data?.message ?? 'Something went wrong',
                error.response?.status,
                error.response?.data?.errors?.code
            )
        )
)

export default api