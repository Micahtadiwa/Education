import type { LucideIcon } from 'lucide-react'
import type { UserRole } from './user'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
  badge?: string | number
  /** Match the route exactly (used for index/overview links). */
  end?: boolean
}

export interface NavSection {
  title?: string
  items: NavItem[]
}

export type RoleNavigation = Record<UserRole, NavSection[]>
