import { Request, Response } from 'express';
import Evenement from '../models/Evenement.js';
import Association from '../models/Association.js';

export async function getCreateAssoPage(req: Request, res: Response): Promise<void> {
    return res.render('createAsso');
}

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