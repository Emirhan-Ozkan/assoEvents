import { Router } from 'express';
import { signup, login, logout, forgotPassword, resetPassword } from '../controllers/authController.js';
import { validateSignup, validateLogin, validateForgot, validateReset } from '../validators/authValidators.js';
import { getForgotPage, getResetPage } from '../views/authViews.js';

const authRouter = Router();

authRouter.post('/signup', validateSignup, signup);
authRouter.post('/login', validateLogin, login);
authRouter.get('/logout', logout);
authRouter.get('/forgot-password', getForgotPage);
authRouter.post('/forgot-password', validateForgot, forgotPassword);
authRouter.get('/reset-password/:token', getResetPage);
authRouter.post('/reset-password/:token', validateReset, resetPassword);

export default authRouter;
