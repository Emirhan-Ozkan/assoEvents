import { Request, Response } from 'express';
import Evenement from '../models/Evenement.js';
import Association from '../models/Association.js';


export async function getCreateAssoPage(req: Request, res: Response): Promise<void> {
    return res.render('createAsso');
}

export async function getSignupPage(req: Request, res: Response): Promise<void> {
    return res.render('signup');
}

export async function getLoginPage(req: Request, res: Response): Promise<void> {
    return res.render('login');
}

async function getAssosForUser(user: any) {
    if (user.role === 'responsable') {
        return Association.find({ _id: user.asso });
    }
    return Association.find({ statut: 'active' });
}

export async function getCreateEventPage(req: Request, res: Response): Promise<void> {
    const assos = await getAssosForUser(res.locals.user);
    return res.render('createEvent', { assos });
}

export async function showEvent(req: Request, res: Response): Promise<void> {
    const event = await Evenement.findById(req.params.id).populate<{ asso: any }>('asso');
    const identifiant = req.params.id
    if (!event) {
        res.sendStatus(404);
        return;
    }
    const user = res.locals.user;
    const canManage = user && (user.role === 'admin' || (event.asso && String(user.asso) === String(event.asso._id)));
    if (!event.publie && !canManage) {
        res.status(404).render('error', { error: 'Évènement introuvable' });
        return;
    }
    return res.render('event', { event, identifiant, canManage });
}

export async function getUpdateEventPage(req: Request, res: Response): Promise<void> {
    const event = await Evenement.findById(req.params.id);
    if (!event) {
        res.sendStatus(404);
        return;
    }
    const assos = await getAssosForUser(res.locals.user);
    return res.render('updateEvent', { event, assos });
}
