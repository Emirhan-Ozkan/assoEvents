import { Request, Response } from 'express';
import Utilisateur from '../models/utilisateur.js';
import Evenement from '../models/Evenement.js';
import Association from '../models/Association.js';
import Inscription from '../models/Inscription.js';


export async function listUsers(req: Request, res: Response) {
    const users = await Utilisateur.find().populate('asso').sort({ name: 1 });
    const assos = await Association.find().sort({ nom: 1 });
    res.render('adminUsers', { users, assos });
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
