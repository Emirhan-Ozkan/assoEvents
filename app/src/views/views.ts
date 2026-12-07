import { Request, Response } from 'express';
import Utilisateur from '../models/utilisateur.js';
import Evenement from '../models/Evenement.js';
import Association from '../models/Association.js';
import Inscription from '../models/Inscription.js';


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
    const nbInscrits = await Inscription.countDocuments({ event: event._id });
    const inscription = user ? await Inscription.findOne({ user: user._id, event: event._id }) : null;
    return res.render('event', { event, identifiant, canManage, nbInscrits, inscription });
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

//ADMIN VIEWS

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

// ASSOS VIEWS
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

export async function getUpdateAssoPage(req: Request, res: Response) {
    const asso = await Association.findById(req.params.id);
    if (!asso) {
        return res.status(404).render('error', { error: 'Association introuvable' });
    }
    res.render('updateAsso', { asso });
}

//AUTH VIEWS
export function getForgotPage(req: Request, res: Response) {
    res.render('forgotpassword');
}

export async function getResetPage(req: Request, res: Response) {
    const user = await Utilisateur.findOne({ resetToken: String(req.params.token), resetExpire: { $gt: new Date() } });
    if (!user) {
        return res.render('resetpassword', { error: 'Lien invalide ou expiré' });
    }
    res.render('resetpassword', { token: String(req.params.token) });
}

//EVENT VIEWS
export async function listEvents(req: Request, res: Response) {
    const { q, categorie, asso } = req.query;
    const assos = await Association.find({ statut: 'active' }).sort({ nom: 1 });
    const filtre: any = { publie: true, asso: { $in: assos.map((a) => a._id) } };
    if (q) {
        filtre.title = { $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    }
    if (categorie) {
        filtre.categorie = String(categorie);
    }
    if (asso) {
        filtre.asso = String(asso);
    }
    const events = await Evenement.find(filtre).populate('asso').sort({ date: 1 });
    const categories = await Evenement.distinct('categorie', { publie: true });
    res.render('events', { events, assos, categories, q, categorie, asso });
}

//INSCRIPTION VIEWS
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

//PROFIL VIEWS
export async function getProfil(req: Request, res: Response) {
    const user = await Utilisateur.findById(res.locals.user._id).populate('asso');
    res.render('profil', { profil: user });
}