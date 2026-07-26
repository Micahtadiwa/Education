import { Router } from 'express';
import { healthRouter } from './health.route';
import { authRouter } from '../modules/auth/auth.routes';
import { userRouter } from '../modules/users/user.routes';
import { uploadRouter } from '../modules/uploads/upload.routes';

/** Root API router. Mount feature routers here as modules are built. */
export const apiRouter = Router();

apiRouter.use('/health', healthRouter);
apiRouter.use('/auth', authRouter);
apiRouter.use('/users', userRouter);
apiRouter.use('/uploads', uploadRouter);
