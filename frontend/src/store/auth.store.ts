import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/constants/app'
import { UserRole } from '@/types/user'
import type { AuthSession, AuthTokens, User } from '@/types/user'

const VALID_ROLES = new Set<string>(Object.values(UserRole))

interface AuthState {
  user: User | null
  tokens: AuthTokens | null
  isAuthenticated: boolean
  setSession: (session: AuthSession) => void
  setUser: (user: User) => void
  setTokens: (tokens: AuthTokens) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      tokens: null,
      isAuthenticated: false,
      setSession: ({ user, tokens }) => set({ user, tokens, isAuthenticated: true }),
      setUser: (user) => set({ user }),
      setTokens: (tokens) => set({ tokens }),
      logout: () => set({ user: null, tokens: null, isAuthenticated: false }),
    }),
    {
      name: STORAGE_KEYS.auth,
      version: 1,
      partialize: (state) => ({
        user: state.user,
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated,
      }),
      // Drop any persisted session whose role predates the current role model
      // (e.g. removed "school_admin" or folded-in "publisher"), forcing a clean
      // re-login instead of leaving a broken, role-less session.
      migrate: (persisted) => {
        const state = persisted as Partial<AuthState> | undefined
        const role = state?.user?.role
        if (role && !VALID_ROLES.has(role)) {
          return { ...state, user: null, tokens: null, isAuthenticated: false }
        }
        return state as AuthState
      },
    },
  ),
)
