import { Request, Response } from 'express'; 
import Utilisateur from '../models/utilisateur.js';
import Evenement from '../models/Evenement.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { JSDOM } from "jsdom";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


export async function getCreateAssoPage(req: Request, res: Response): Promise<void> {
    return res.render('createAsso');
}

export async function getSignupPage(req: Request, res: Response): Promise<void> {
    return res.render('signup');
}

export async function getLoginPage(req: Request, res: Response): Promise<void> {
    return res.render('login');
}

export async function getCreateEventPage(req: Request, res: Response): Promise<void> {
    return res.render('createEvent');
}

export async function showEvent(req: Request, res: Response): Promise<void> {
    const event = await Evenement.findById(req.params.id);
    const identifiant = req.params.id
    if (!event) {
        res.sendStatus(404);
        return;
    }
    return res.render('event', { event, identifiant });
}

export async function getUpdateEventPage(req: Request, res: Response): Promise<void> {
    const event = await Evenement.findById(req.params.id);
    if (!event) {
        res.sendStatus(404);
        return;
    }
    return res.render('updateEvent', { event });
}