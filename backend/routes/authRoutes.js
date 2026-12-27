import express from 'express';
import { forgotPassword, login, logout, resetPassword, registration, verifyEmail, resendVerificationEmail } from '../controllers/authController.js';

const authRouter = express.Router();

authRouter.post('/register', registration);
authRouter.post('/register/verify', verifyEmail);
authRouter.post('/register/resend-verification', resendVerificationEmail);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.post('/forgot-password', forgotPassword);
authRouter.post('/reset-password', resetPassword);

export default authRouter;