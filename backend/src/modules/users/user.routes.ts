import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import * as userController from './user.controller';

export const userRouter = Router();

// Every /users route requires a valid access token.
userRouter.use(authenticate);

userRouter.get('/me', userController.getMe);
userRouter.patch('/me', userController.updateMe);
userRouter.post('/me/password', userController.changePassword);
userRouter.post('/me/2fa', userController.setTwoFactor);
