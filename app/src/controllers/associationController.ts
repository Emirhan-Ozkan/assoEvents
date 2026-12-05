import { Request, Response } from 'express';
import Association from '../models/Association.js';
import Evenement from '../models/Evenement.js';
import Inscription from '../models/Inscription.js';
import Utilisateur from '../models/utilisateur.js';

export async function listAssos(req: Request, res: Response) {
    const user = res.locals.user;
    let assos;
    if (user && user.role === 'admin') {
        assos = await Association.find().sort({ nom: 1 });
    }
    else {
        assos = await Association.find({ statut: 'active' }).sort({ nom: 1 });
    }
    res.render('associations', { assos });
}

export async function showAsso(req: Request, res: Response) {
    const asso = await Association.findById(req.params.id);
    if (!asso) {
        return res.status(404).render('error', { error: 'Association introuvable' });
    }
    const events = await Evenement.find({ asso: asso._id, publie: true }).sort({ date: 1 });
    res.render('asso', { asso, events });
}

export async function createAsso(req: Request, res: Response) {
    try {
        const { nom, description, contact, logo } = req.body;
        const asso = await Association.create({ nom, description, contact, logo });
        res.redirect(`/asso/${asso._id}`);
    }
    catch (err) {
        res.status(400).render('createAsso', { error: 'Données invalides' });
    }
}

export async function getUpdateAssoPage(req: Request, res: Response) {
    const asso = await Association.findById(req.params.id);
    if (!asso) {
        return res.status(404).render('error', { error: 'Association introuvable' });
    }
    res.render('updateAsso', { asso });
}

export async function updateAsso(req: Request, res: Response) {
    const { nom, description, contact, logo } = req.body;
    try {
        const asso = await Association.findByIdAndUpdate(req.params.id, { nom, description, contact, logo }, { runValidators: true });
        if (!asso) {
            return res.status(404).render('error', { error: 'Association introuvable' });
        }
        res.redirect(`/asso/${req.params.id}`);
    }
    catch (err) {
        res.status(400).render('error', { error: 'Données invalides' });
    }
}

export async function toggleAsso(req: Request, res: Response) {
    const asso = await Association.findById(req.params.id);
    if (!asso) {
        return res.status(404).render('error', { error: 'Association introuvable' });
    }
    asso.statut = asso.statut === 'active' ? 'inactive' : 'active';
    await asso.save();
    res.redirect(`/asso/${asso._id}`);
}

export async function deleteAsso(req: Request, res: Response) {
    const asso = await Association.findByIdAndDelete(req.params.id);
    if (!asso) {
        return res.status(404).render('error', { error: 'Association introuvable' });
    }
    const events = await Evenement.find({ asso: asso._id });
    await Inscription.deleteMany({ event: { $in: events.map((e) => e._id) } });
    await Evenement.deleteMany({ asso: asso._id });
    await Utilisateur.updateMany({ asso: asso._id }, { $unset: { asso: 1 } });
    res.redirect('/associations');
}
