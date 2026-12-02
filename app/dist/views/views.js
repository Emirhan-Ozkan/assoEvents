import Evenement from '../models/evenement.js';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export async function getCreateAssoPage(req, res) {
    return res.render('createAsso');
}
export async function getSignupPage(req, res) {
    return res.render('signup');
}
export async function getLoginPage(req, res) {
    return res.render('login');
}
export async function getCreateEventPage(req, res) {
    return res.render('createEvent');
}
export async function showEvent(req, res) {
    const event = await Evenement.findById(req.params.id);
    const identifiant = req.params.id;
    if (!event) {
        res.sendStatus(404);
        return;
    }
    return res.render('event', { event, identifiant });
}
export async function getUpdateEventPage(req, res) {
    const event = await Evenement.findById(req.params.id);
    if (!event) {
        res.sendStatus(404);
        return;
    }
    return res.render('updateEvent', { event });
}
//# sourceMappingURL=views.js.map