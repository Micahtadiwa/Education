/**
 * Central route path registry. Import these instead of hardcoding strings so
 * refactors stay type-safe and links never drift.
 */
export const ROUTES = {
  // Public
  home: '/',
  features: '/features',
  pricing: '/pricing',
  marketplace: '/marketplace',
  blog: '/blog',
  contact: '/contact',
  faqs: '/faqs',

  // Auth
  login: '/auth/login',
  register: '/auth/register',
  forgotPassword: '/auth/forgot-password',
  resetPassword: '/auth/reset-password',
  verifyEmail: '/auth/verify-email',
  twoFactor: '/auth/two-factor',
  profileSetup: '/auth/profile-setup',

  // App shell (role dashboards live beneath this)
  app: '/app',
  dashboard: '/app/dashboard',
  aiAssistant: '/app/ai-assistant',
  aiGenerator: '/app/ai-generator',
  library: '/app/library',
  appMarketplace: '/app/marketplace',
  classroom: '/app/classroom',
  social: '/app/community',
  messages: '/app/messages',
  notifications: '/app/notifications',
  calendar: '/app/calendar',
  analytics: '/app/analytics',
  profile: '/app/profile',
  settings: '/app/settings',

  notFound: '/404',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
