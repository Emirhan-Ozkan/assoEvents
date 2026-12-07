import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Utilisateur from '../models/utilisateur.js';
import Evenement from '../models/Evenement.js';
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

export function hasRole(...roles: string[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = res.locals.user;
        if (!user) {
            return res.redirect('/login');
        }
        if (!roles.includes(user.role)) {
            return res.status(403).render('error', { error: 'Accès refusé' });
        }
        next();
    };
}

export function canManageAsso(req: Request, res: Response, next: NextFunction) {
    const user = res.locals.user;
    if (!user) {
        return res.redirect('/login');
    }
    if (user.role === 'admin' || (user.role === 'responsable' && String(user.asso) === req.params.id)) {
        return next();
    }
    res.status(403).render('error', { error: 'Accès refusé' });
}

export function canCreateEvent(req: Request, res: Response, next: NextFunction) {
    const user = res.locals.user;
    if (!user) {
        return res.redirect('/login');
    }
    if (user.role === 'admin') {
        return next();
    }
    if (user.role === 'responsable' && user.asso) {
        if (req.body) {
            req.body.asso = String(user.asso);
        }
        return next();
    }
    res.status(403).render('error', { error: 'Accès refusé' });
}

export async function canManageEvent(req: Request, res: Response, next: NextFunction) {
    const user = res.locals.user;
    if (!user) {
        return res.redirect('/login');
    }
    const event = await Evenement.findById(req.params.id);
    if (!event) {
        return res.status(404).render('error', { error: 'Évènement introuvable' });
    }
    if (user.role === 'admin') {
        return next();
    }
    if (user.role === 'responsable' && String(user.asso) === String(event.asso)) {
        if (req.body) {
            req.body.asso = String(user.asso);
        }
        return next();
    }
    res.status(403).render('error', { error: 'Accès refusé' });
}
