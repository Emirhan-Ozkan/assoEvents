import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import Utilisateur from '../models/utilisateur.js';
import { JWT_SECRET } from '../config/jwt.js';

function createToken(res: Response, id: string) {
    const token = jwt.sign({ id }, JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, { httpOnly: true, sameSite: 'strict', maxAge: 24 * 60 * 60 * 1000 });
}

export async function signup(req: Request, res: Response) {
    const { name, email, password } = req.body;
    const exist = await Utilisateur.findOne({ email });
    if (exist) {
        return res.status(400).render('signup', { error: 'Cet email est déjà utilisé' });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = await Utilisateur.create({ name, email, password: hash });
    createToken(res, user._id.toString());
    res.redirect('/');
}

export async function login(req: Request, res: Response) {
    const { email, password } = req.body;
    const user = await Utilisateur.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).render('login', { error: 'Email ou mot de passe incorrect' });
    }
    createToken(res, user._id.toString());
    res.redirect('/');
}

export function logout(req: Request, res: Response) {
    res.clearCookie('token');
    res.redirect('/login');
}

export function getForgotPage(req: Request, res: Response) {
    res.render('forgotpassword');
}

export async function forgotPassword(req: Request, res: Response) {
    const user = await Utilisateur.findOne({ email: req.body.email });
    if (user) {
        user.resetToken = crypto.randomBytes(32).toString('hex');
        user.resetExpire = new Date(Date.now() + 15 * 60 * 1000);
        await user.save();
        console.log(`Lien de réinitialisation pour ${user.email} : http://localhost:3000/reset-password/${user.resetToken}`);
        res.render('forgotpassword', { message: `Si cet email existe, un lien de réinitialisation a été envoyé. Voici le lien : http://localhost:3000/reset-password/${user.resetToken}` });
    }
    else {
        res.render('forgotpassword', { error: `Cet utilisateur n'existe pas` });
    }
}

export async function getResetPage(req: Request, res: Response) {
    const user = await Utilisateur.findOne({ resetToken: String(req.params.token), resetExpire: { $gt: new Date() } });
    if (!user) {
        return res.render('resetpassword', { error: 'Lien invalide ou expiré' });
    }
    res.render('resetpassword', { token: String(req.params.token) });
}

export async function resetPassword(req: Request, res: Response) {
    const user = await Utilisateur.findOne({ resetToken: String(req.params.token), resetExpire: { $gt: new Date() } });
    if (!user) {
        return res.render('resetpassword', { error: 'Lien invalide ou expiré' });
    }
    user.password = await bcrypt.hash(req.body.password, 10);
    user.resetToken = null;
    user.resetExpire = null;
    await user.save();
    res.render('login', { message: 'Mot de passe modifié, vous pouvez vous connecter' });
}
