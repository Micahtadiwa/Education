import { z } from 'zod';

export const updateProfileSchema = z
  .object({
    firstName: z.string().min(1).max(80).optional(),
    lastName: z.string().min(1).max(80).optional(),
    bio: z.string().max(500).nullable().optional(),
    phone: z.string().max(30).nullable().optional(),
    avatarUrl: z.string().url().nullable().optional(),
  })
  .refine((obj) => Object.keys(obj).length > 0, {
    message: 'Provide at least one field to update',
  });
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(128),
});
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

export const twoFactorSchema = z.object({
  enabled: z.boolean(),
});
export type TwoFactorInput = z.infer<typeof twoFactorSchema>;
