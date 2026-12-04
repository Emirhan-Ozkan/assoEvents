import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Utilisateur from '../models/utilisateur.js';
import { JWT_SECRET } from '../config/jwt.js';

export async function loadUser(req: Request, res: Response, next: NextFunction) {
    res.locals.user = null;
    const token = req.cookies.token;
    if (token) {
        try {
            const data = jwt.verify(token, JWT_SECRET) as { id: string };
            res.locals.user = await Utilisateur.findById(data.id);
        }
        catch (err) {
            res.clearCookie('token');
        }
    }
    next();
}

export function isLoggedIn(req: Request, res: Response, next: NextFunction) {
    if (!res.locals.user) {
        return res.redirect('/login');
    }
    next();
}
