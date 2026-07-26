import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/constants/app'

export type ThemeMode = 'light' | 'dark' | 'system'

interface ThemeState {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
  toggle: () => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: 'system',
      setMode: (mode) => set({ mode }),
      toggle: () => {
        const isDark = document.documentElement.classList.contains('dark')
        set({ mode: isDark ? 'light' : 'dark' })
      },
    }),
    { name: STORAGE_KEYS.theme },
  ),
)
