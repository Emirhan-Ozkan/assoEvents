import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import Utilisateur from '../models/utilisateur.js';
import Inscription from '../models/Inscription.js';

export async function getProfil(req: Request, res: Response) {
    const user = await Utilisateur.findById(res.locals.user._id).populate('asso');
    res.render('profil', { profil: user });
}

export async function updateProfil(req: Request, res: Response) {
    const { name, email, password } = req.body;
    const user = res.locals.user;
    const autre = await Utilisateur.findOne({ email, _id: { $ne: user._id } });
    if (autre) {
        return res.status(400).render('profil', { profil: user, error: 'Cet email est déjà utilisé' });
    }
    user.name = name;
    user.email = email;
    if (password) {
        user.password = await bcrypt.hash(password, 10);
    }
    await user.save();
    res.render('profil', { profil: user, message: 'Profil mis à jour' });
}

export async function deleteProfil(req: Request, res: Response) {
    const user = res.locals.user;
    await Inscription.deleteMany({ user: user._id });
    await Utilisateur.findByIdAndDelete(user._id);
    res.clearCookie('token');
    res.redirect('/');
}
