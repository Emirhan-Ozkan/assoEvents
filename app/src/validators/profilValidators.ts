import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';

export const validateProfil = [
    body('name').trim().notEmpty().withMessage('Le nom est requis'),
    body('email').trim().toLowerCase().isEmail().withMessage('Email invalide'),
    body('password').optional({ values: 'falsy' }).isLength({ min: 6 }).withMessage('Le mot de passe doit contenir au moins 6 caractères'),
    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            res.status(400).render('profil', { profil: res.locals.user, error: errors.array()[0]?.msg });
            return;
        }
        next();
    }
];
