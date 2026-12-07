import { Request, Response } from 'express';
import Inscription from '../models/Inscription.js';
import Evenement from '../models/Evenement.js';

export async function inscrire(req: Request, res: Response) {
    const user = res.locals.user;
    const event = await Evenement.findById(req.params.id);
    if (!event || !event.publie) {
        return res.status(404).render('error', { error: 'Évènement introuvable' });
    }
    const deja = await Inscription.findOne({ user: user._id, event: event._id });
    if (deja) {
        return res.status(400).render('error', { error: 'Vous êtes déjà inscrit à cet évènement' });
    }
    const nbInscrits = await Inscription.countDocuments({ event: event._id });
    if (nbInscrits >= event.capacite) {
        return res.status(400).render('error', { error: 'Cet évènement est complet' });
    }
    await Inscription.create({ user: user._id, event: event._id });
    res.redirect('/myEvents');
}

export async function annuler(req: Request, res: Response) {
    const user = res.locals.user;
    const inscription = await Inscription.findById(req.params.id);
    if (!inscription) {
        return res.status(404).render('error', { error: 'Inscription introuvable' });
    }
    if (String(inscription.user) !== String(user._id) && user.role !== 'admin') {
        return res.status(403).render('error', { error: 'Accès refusé' });
    }
    await inscription.deleteOne();
    res.redirect('/myEvents');
}

export async function mesInscriptions(req: Request, res: Response) {
    const inscriptions = await Inscription.find({ user: res.locals.user._id }).populate('event').sort({ date: -1 });
    res.render('myEvents', { inscriptions });
}

export async function listeInscrits(req: Request, res: Response) {
    const event = await Evenement.findById(req.params.id);
    if (!event) {
        return res.status(404).render('error', { error: 'Évènement introuvable' });
    }
    const inscriptions = await Inscription.find({ event: event._id }).populate('user').sort({ date: 1 });
    res.render('inscrits', { event, inscriptions });
}
