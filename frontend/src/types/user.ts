/** Every EduSphere user belongs to exactly one role. */
export const UserRole = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
  PARENT: 'parent',
  SELLER: 'seller',
} as const

export type UserRole = (typeof UserRole)[keyof typeof UserRole]

export interface School {
  id: string
  name: string
  logoUrl?: string
  district?: string
  province?: string
}

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  role: UserRole
  avatarUrl?: string
  bio?: string
  phone?: string
  school?: School
  isEmailVerified: boolean
  isTwoFactorEnabled: boolean
  createdAt: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface AuthSession {
  user: User
  tokens: AuthTokens
}
