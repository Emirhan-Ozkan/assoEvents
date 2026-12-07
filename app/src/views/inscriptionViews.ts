import { Request, Response } from 'express';
import Evenement from '../models/Evenement.js';
import Inscription from '../models/Inscription.js';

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