import { Request, Response } from 'express'; 
import Utilisateur from '../models/utilisateur.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { JSDOM } from "jsdom";
import Evenement from '../models/evenement.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function createEvent(req: Request, res: Response): Promise<Response>  {
    try {
        const newEvent = await Evenement.create(req.body);
        console.log('Nouvel utilisateur reçu :', req.body);
        return res.send(201).json(newEvent);
    }
    catch (err) {
        console.log("Erreur :", err);
        return res.send(400);
    }

}

export async function updateEvent(req: Request, res: Response): Promise<Response> {
    try {
        const event = await Evenement.findByIdAndUpdate(req.params.id, req.body);
        if (!event) {
            return res.status(404);
        }
        res.status(200);
        res.redirect(303, `../event/${req.params.id}`);
        return res;
    }
    catch (err) {
        console.log(err);
        return res.status(400);
    }
}

export async function deleteEvent(req: Request, res: Response): Promise<Response> {
    try {
        const event = await Evenement.findByIdAndDelete(req.params.id);
        if (!event) {
            return res.status(404);
        }
        res.status(200);
        res.redirect(303, `/`);
        return res;
    }
    catch (err) {
        console.log(err);
        return res.status(400);
    }
}