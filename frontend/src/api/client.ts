import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios'
import { API_BASE_URL } from '@/constants/app'
import { useAuthStore } from '@/store/auth.store'
import { ROUTES } from '@/constants/routes'
import type { ApiError } from '@/types/common'

/**
 * Error body shape returned by the Express backend:
 *   { error: { message, details? } }
 * (see backend/src/middleware/errorHandler.ts).
 */
interface BackendErrorBody {
  error?: { message?: string; details?: unknown }
  message?: string
  errors?: Record<string, string[]>
}

/**
 * Configured Axios instance. Attaches the bearer token, normalises errors and
 * bounces the user to login on a hard 401. Swap the base URL via env to point
 * at the NestJS backend.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().tokens?.accessToken
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<BackendErrorBody>) => {
    const status = error.response?.status
    if (status === 401) {
      useAuthStore.getState().logout()
      if (!window.location.pathname.startsWith('/auth')) {
        window.location.assign(ROUTES.login)
      }
    }
    const body = error.response?.data
    const normalised: ApiError = {
      statusCode: status ?? 0,
      message:
        body?.error?.message ??
        body?.message ??
        error.message ??
        'Something went wrong. Please try again.',
      errors: body?.errors,
    }
    return Promise.reject(normalised)
  },
)
