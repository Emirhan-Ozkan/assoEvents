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
//# sourceMappingURL=views.js.map