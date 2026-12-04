import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';

function checkErrors(view: string) {
    return (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            res.status(400).render(view, { error: errors.array()[0]?.msg, token: req.params.token });
            return;
        }
        next();
    };
}

export const validateSignup = [
    body('name').trim().notEmpty().withMessage('Le nom est requis'),
    body('email').trim().toLowerCase().isEmail().withMessage('Email invalide'),
    body('password').isLength({ min: 6 }).withMessage('Le mot de passe doit contenir au moins 6 caractères'),
    checkErrors('signup')
];

export const validateLogin = [
    body('email').trim().toLowerCase().isEmail().withMessage('Email invalide'),
    body('password').notEmpty().withMessage('Le mot de passe est requis'),
    checkErrors('login')
];

export const validateForgot = [
    body('email').trim().toLowerCase().isEmail().withMessage('Email invalide'),
    checkErrors('forgotpassword')
];

export const validateReset = [
    body('password').isLength({ min: 6 }).withMessage('Le mot de passe doit contenir au moins 6 caractères'),
    checkErrors('resetpassword')
];
