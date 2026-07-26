import bcrypt from 'bcryptjs';
import { prisma } from '../../config/prisma';
import { env } from '../../config/env';
import { ApiError } from '../../utils/ApiError';
import { toPublicUser, type PublicUser } from './user.mapper';
import type { UpdateProfileInput } from './user.schemas';

export async function getProfile(userId: string): Promise<PublicUser> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw ApiError.notFound('User not found');
  }
  return toPublicUser(user);
}

export async function updateProfile(
  userId: string,
  input: UpdateProfileInput,
): Promise<PublicUser> {
  // Prisma ignores `undefined` fields, so only the provided keys are updated;
  // explicit `null` clears the optional column (bio/phone/avatarUrl).
  const user = await prisma.user.update({ where: { id: userId }, data: input });
  return toPublicUser(user);
}

export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw ApiError.notFound('User not found');
  }

  const matches = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!matches) {
    throw ApiError.unauthorized('Current password is incorrect');
  }

  const passwordHash = await bcrypt.hash(newPassword, env.BCRYPT_ROUNDS);
  await prisma.user.update({ where: { id: userId }, data: { passwordHash } });

  // Invalidate all existing sessions so a password change logs out other devices.
  await prisma.refreshToken.updateMany({
    where: { userId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

/**
 * Toggle the two-factor flag. Real TOTP enrollment (secret + verification) is a
 * later module; for now this mirrors the frontend Settings toggle.
 */
export async function setTwoFactor(
  userId: string,
  enabled: boolean,
): Promise<PublicUser> {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { isTwoFactorEnabled: enabled },
  });
  return toPublicUser(user);
}
