import { UserRole } from '@/types/user'

export interface RoleMeta {
  value: UserRole
  label: string
  description: string
  /** Tailwind classes for the role chip. */
  chip: string
}

export const ROLE_META: Record<UserRole, RoleMeta> = {
  [UserRole.ADMIN]: {
    value: UserRole.ADMIN,
    label: 'Administrator',
    description: 'Full platform administration and oversight.',
    chip: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  },
  [UserRole.TEACHER]: {
    value: UserRole.TEACHER,
    label: 'Teacher',
    description: 'Generate, organise and sell teaching resources — powered by AI.',
    chip: 'bg-primary/10 text-primary',
  },
  [UserRole.STUDENT]: {
    value: UserRole.STUDENT,
    label: 'Student',
    description: 'Find HBC & Zimbabwe-syllabus resources, past papers and AI tutoring.',
    chip: 'bg-accent/10 text-accent',
  },
  [UserRole.PARENT]: {
    value: UserRole.PARENT,
    label: 'Parent / Guardian',
    description: "Follow your children's performance and school life.",
    chip: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  [UserRole.SELLER]: {
    value: UserRole.SELLER,
    label: 'Seller / Publisher',
    description: 'Publish, sell and distribute educational resources.',
    chip: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
  },
}

/** Roles a visitor may self-select during registration. */
export const REGISTERABLE_ROLES: UserRole[] = [
  UserRole.TEACHER,
  UserRole.STUDENT,
  UserRole.PARENT,
  UserRole.SELLER,
]
