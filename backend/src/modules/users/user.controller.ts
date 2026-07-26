import type { Request, Response } from 'express';
import { ApiError } from '../../utils/ApiError';
import * as userService from './user.service';
import {
  changePasswordSchema,
  twoFactorSchema,
  updateProfileSchema,
} from './user.schemas';

function requireUserId(req: Request): string {
  if (!req.user) {
    throw ApiError.unauthorized();
  }
  return req.user.sub;
}

export async function getMe(req: Request, res: Response) {
  res.json({ user: await userService.getProfile(requireUserId(req)) });
}

export async function updateMe(req: Request, res: Response) {
  const input = updateProfileSchema.parse(req.body);
  res.json({ user: await userService.updateProfile(requireUserId(req), input) });
}

export async function changePassword(req: Request, res: Response) {
  const { currentPassword, newPassword } = changePasswordSchema.parse(req.body);
  await userService.changePassword(requireUserId(req), currentPassword, newPassword);
  res.status(204).send();
}

export async function setTwoFactor(req: Request, res: Response) {
  const { enabled } = twoFactorSchema.parse(req.body);
  res.json({ user: await userService.setTwoFactor(requireUserId(req), enabled) });
}
