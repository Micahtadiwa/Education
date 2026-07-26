import type { UserRole } from '@prisma/client';

// Augment Express's Request with the authenticated principal set by the
// `authenticate` middleware.
declare global {
  namespace Express {
    interface Request {
      user?: {
        sub: string;
        role: UserRole;
      };
    }
  }
}

export {};
