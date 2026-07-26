import type { User } from '@prisma/client';

/**
 * Public-facing user shape returned by the API. Mirrors the frontend `User`
 * type (src/types/user.ts) — note `role` is lowercased to match the frontend's
 * UserRole string values, and `passwordHash` is never exposed.
 */
export interface PublicUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  avatarUrl: string | null;
  bio: string | null;
  phone: string | null;
  isEmailVerified: boolean;
  isTwoFactorEnabled: boolean;
  createdAt: string;
}

export function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role.toLowerCase(),
    avatarUrl: user.avatarUrl,
    bio: user.bio,
    phone: user.phone,
    isEmailVerified: user.isEmailVerified,
    isTwoFactorEnabled: user.isTwoFactorEnabled,
    createdAt: user.createdAt.toISOString(),
  };
}
