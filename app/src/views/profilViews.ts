import { Request, Response } from 'express';
import Utilisateur from '../models/utilisateur.js';



export async function getProfil(req: Request, res: Response) {
    const user = await Utilisateur.findById(res.locals.user._id).populate('asso');
    res.render('profil', { profil: user });
}