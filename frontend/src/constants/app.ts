export const APP = {
  name: import.meta.env.VITE_APP_NAME || 'EduSphere Zimbabwe',
  shortName: 'EduSphere',
  tagline: 'Learn. Teach. Collaborate. Grow.',
  description: 'An AI-powered educational ecosystem for Zimbabwe.',
  supportEmail: 'support@edusphere.co.zw',
} as const

export const STORAGE_KEYS = {
  auth: 'edusphere.auth',
  theme: 'edusphere.theme',
  language: 'edusphere.language',
} as const

export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false'
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'
