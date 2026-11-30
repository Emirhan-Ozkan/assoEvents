import { Request, Response } from 'express'; 
import Utilisateur from '../models/utilisateur.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { JSDOM } from "jsdom";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


export async function getCreateAssoPage(req: Request, res: Response): Promise<Response> {
    // prendre le fichier html
    const vue = path.join(__dirname, '../../public/createAsso.html');
    const html = fs.readFileSync(vue, 'utf-8');

    // l'envoyer
    return res.send(html);
}

export async function getSignupPage(req: Request, res: Response): Promise<Response> {
    // prendre le fichier html
    const vue = path.join(__dirname, '../../public/signup.html');
    const html = fs.readFileSync(vue, 'utf-8');

    // l'envoyer
    return res.send(html);
}

export async function getLoginPage(req: Request, res: Response): Promise<Response> {
    // prendre le fichier html
    const vue = path.join(__dirname, '../../public/login.html');
    const html = fs.readFileSync(vue, 'utf-8');

    // l'envoyer
    return res.send(html);
}

export async function getCreateEventPage(req: Request, res: Response): Promise<Response> {
    // prendre le fichier html
    const vue = path.join(__dirname, '../../public/createEvent.html');
    const html = fs.readFileSync(vue, 'utf-8');

    // l'envoyer
    return res.send(html);
}