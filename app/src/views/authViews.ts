import { Request, Response } from 'express';
import Utilisateur from '../models/utilisateur.js';

export async function getSignupPage(req: Request, res: Response): Promise<void> {
    return res.render('signup');
}

export async function getLoginPage(req: Request, res: Response): Promise<void> {
    return res.render('login');
}

export function getForgotPage(req: Request, res: Response) {
    res.render('forgotpassword');
}

export async function getResetPage(req: Request, res: Response) {
    const user = await Utilisateur.findOne({ resetToken: String(req.params.token), resetExpire: { $gt: new Date() } });
    if (!user) {
        return res.render('resetpassword', { error: 'Lien invalide ou expiré' });
    }
    res.render('resetpassword', { token: String(req.params.token) });
}