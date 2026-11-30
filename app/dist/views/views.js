import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export async function getCreateAssoPage(req, res) {
    // prendre le fichier html
    const vue = path.join(__dirname, '../../public/createAsso.html');
    const html = fs.readFileSync(vue, 'utf-8');
    // l'envoyer
    return res.send(html);
}
export async function getSignupPage(req, res) {
    // prendre le fichier html
    const vue = path.join(__dirname, '../../public/signup.html');
    const html = fs.readFileSync(vue, 'utf-8');
    // l'envoyer
    return res.send(html);
}
export async function getLoginPage(req, res) {
    // prendre le fichier html
    const vue = path.join(__dirname, '../../public/login.html');
    const html = fs.readFileSync(vue, 'utf-8');
    // l'envoyer
    return res.send(html);
}
export async function getCreateEventPage(req, res) {
    // prendre le fichier html
    const vue = path.join(__dirname, '../../public/createEvent.html');
    const html = fs.readFileSync(vue, 'utf-8');
    // l'envoyer
    return res.send(html);
}
//# sourceMappingURL=views.js.map