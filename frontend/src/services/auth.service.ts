import { apiClient } from '@/api/client'
import { useAuthStore } from '@/store/auth.store'
import type { AuthSession, User, UserRole } from '@/types/user'

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  firstName: string
  lastName: string
  email: string
  password: string
  role: UserRole
}

/**
 * Auth API calls against the Express backend (backend/, /api/v1/auth).
 * Login and register return an { user, tokens } envelope that matches
 * AuthSession directly; /me and the users routes wrap the payload in { user }.
 */
export const authService = {
  async login(payload: LoginPayload): Promise<AuthSession> {
    const { data } = await apiClient.post<AuthSession>('/auth/login', payload)
    return data
  },

  async register(payload: RegisterPayload): Promise<AuthSession> {
    const { data } = await apiClient.post<AuthSession>('/auth/register', payload)
    return data
  },

  async me(): Promise<User> {
    const { data } = await apiClient.get<{ user: User }>('/auth/me')
    return data.user
  },

  async logout(): Promise<void> {
    const refreshToken = useAuthStore.getState().tokens?.refreshToken
    if (!refreshToken) return
    // Backend revokes the refresh token; a missing/invalid one is harmless.
    await apiClient.post('/auth/logout', { refreshToken }).catch(() => undefined)
  },

  // TODO: no backend endpoint yet — wired as a no-op stub so the UI flow works.
  // Replace with a real POST /auth/forgot-password once the endpoint exists.
  async forgotPassword(email: string): Promise<{ message: string }> {
    return { message: `If an account exists for ${email}, a reset link has been sent.` }
  },
}
