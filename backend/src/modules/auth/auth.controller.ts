import type { Request, Response } from 'express';
import { ApiError } from '../../utils/ApiError';
import * as authService from './auth.service';
import { loginSchema, refreshSchema, registerSchema } from './auth.schemas';

export async function register(req: Request, res: Response) {
  const input = registerSchema.parse(req.body);
  const result = await authService.register(input);
  res.status(201).json(result);
}

export async function login(req: Request, res: Response) {
  const input = loginSchema.parse(req.body);
  res.json(await authService.login(input));
}

export async function refresh(req: Request, res: Response) {
  const { refreshToken } = refreshSchema.parse(req.body);
  res.json(await authService.refresh(refreshToken));
}

export async function logout(req: Request, res: Response) {
  const { refreshToken } = refreshSchema.parse(req.body);
  await authService.logout(refreshToken);
  res.status(204).send();
}

export async function me(req: Request, res: Response) {
  if (!req.user) {
    throw ApiError.unauthorized();
  }
  res.json({ user: await authService.getMe(req.user.sub) });
}
