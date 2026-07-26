import { create } from 'zustand'

export type Language = 'en' | 'sn' | 'nd'

interface UIState {
  sidebarCollapsed: boolean
  mobileSidebarOpen: boolean
  commandOpen: boolean
  language: Language
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  setMobileSidebarOpen: (open: boolean) => void
  setCommandOpen: (open: boolean) => void
  setLanguage: (language: Language) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  mobileSidebarOpen: false,
  commandOpen: false,
  language: 'en',
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
  setMobileSidebarOpen: (mobileSidebarOpen) => set({ mobileSidebarOpen }),
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  setLanguage: (language) => set({ language }),
}))
