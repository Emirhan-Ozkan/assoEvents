import Evenement from '../models/Evenement.js';
import Association from '../models/Association.js';
import Inscription from '../models/Inscription.js';
export async function getCreateAssoPage(req, res) {
    return res.render('createAsso');
}
export async function getSignupPage(req, res) {
    return res.render('signup');
}
export async function getLoginPage(req, res) {
    return res.render('login');
}
async function getAssosForUser(user) {
    if (user.role === 'responsable') {
        return Association.find({ _id: user.asso });
    }
    return Association.find({ statut: 'active' });
}
export async function getCreateEventPage(req, res) {
    const assos = await getAssosForUser(res.locals.user);
    return res.render('createEvent', { assos });
}
export async function showEvent(req, res) {
    const event = await Evenement.findById(req.params.id).populate('asso');
    const identifiant = req.params.id;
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
export async function getUpdateEventPage(req, res) {
    const event = await Evenement.findById(req.params.id);
    if (!event) {
        res.sendStatus(404);
        return;
    }
    const assos = await getAssosForUser(res.locals.user);
    return res.render('updateEvent', { event, assos });
}
//# sourceMappingURL=views.js.map