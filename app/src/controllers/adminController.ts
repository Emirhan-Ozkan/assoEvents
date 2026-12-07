import { Request, Response } from 'express';
import Utilisateur from '../models/utilisateur.js';
import Association from '../models/Association.js';
import Inscription from '../models/Inscription.js';
import Evenement from '../models/Evenement.js';

export async function updateUserRole(req: Request, res: Response) {
    const { role, asso } = req.body;
    if (String(res.locals.user._id) === req.params.id) {
        return res.status(400).render('error', { error: 'Vous ne pouvez pas modifier votre propre rôle' });
    }
    if (role === 'responsable' && !asso) {
        return res.status(400).render('error', { error: 'Un responsable doit avoir une association' });
    }
    const user = await Utilisateur.findById(req.params.id);
    if (!user) {
        return res.status(404).render('error', { error: 'Utilisateur introuvable' });
    }
    user.role = role;
    user.asso = role === 'responsable' ? asso : null;
    await user.save();
    res.redirect('/admin/users');
}

export async function deleteUser(req: Request, res: Response) {
    if (String(res.locals.user._id) === req.params.id) {
        return res.status(400).render('error', { error: 'Utilisez votre profil pour supprimer votre compte' });
    }
    const user = await Utilisateur.findByIdAndDelete(req.params.id);
    if (!user) {
        return res.status(404).render('error', { error: 'Utilisateur introuvable' });
    }
    await Inscription.deleteMany({ user: user._id });
    res.redirect('/admin/users');
}
