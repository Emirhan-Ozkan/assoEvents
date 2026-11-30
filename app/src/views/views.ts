import { Request, Response } from 'express'; 
import Utilisateur from '../models/utilisateur.js';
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
    return res.render('createAsso');
}

export async function getLoginPage(req: Request, res: Response): Promise<void> {
    return res.render('createAsso');
}

export async function getCreateEventPage(req: Request, res: Response): Promise<void> {
    return res.render('createAsso');
}