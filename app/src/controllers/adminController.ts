import { Request, Response } from 'express';
import Utilisateur from '../models/utilisateur.js';
import Association from '../models/Association.js';
import Inscription from '../models/Inscription.js';
import Evenement from '../models/Evenement.js';

export async function listUsers(req: Request, res: Response) {
    const users = await Utilisateur.find().populate('asso').sort({ name: 1 });
    const assos = await Association.find().sort({ nom: 1 });
    res.render('adminUsers', { users, assos });
}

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

export async function dashboard(req: Request, res: Response) {
    const user = res.locals.user;
    const filtreAsso: any = user.role === 'admin' ? {} : { _id: user.asso };
    const filtreEvent: any = user.role === 'admin' ? {} : { asso: user.asso };
    const assos = await Association.find(filtreAsso).sort({ nom: 1 });
    const events = await Evenement.find(filtreEvent).populate('asso').sort({ date: 1 });
    const nbInscrits: any = {};
    for (const event of events) {
        nbInscrits[String(event._id)] = await Inscription.countDocuments({ event: event._id });
    }
    res.render('dashboard', { assos, events, nbInscrits });
}
