import Evenement from '../models/Evenement.js';
import Association from '../models/Association.js';
import Inscription from '../models/Inscription.js';
export async function createEvent(req, res) {
    try {
        const newEvent = await Evenement.create(req.body);
        console.log('Nouvel évènement reçu :', req.body);
        return res.status(201).json(newEvent);
    }
    catch (err) {
        console.log("Erreur :", err);
        return res.sendStatus(400);
    }
}
export async function updateEvent(req, res) {
    try {
        const event = await Evenement.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
        if (!event) {
            return res.sendStatus(404);
        }
        res.redirect(303, `../event/${req.params.id}`);
        return res;
    }
    catch (err) {
        console.log(err);
        return res.sendStatus(400);
    }
}
export async function deleteEvent(req, res) {
    try {
        const event = await Evenement.findByIdAndDelete(req.params.id);
        if (!event) {
            return res.sendStatus(404);
        }
        await Inscription.deleteMany({ event: event._id });
        res.redirect(303, `/`);
        return res;
    }
    catch (err) {
        console.log(err);
        return res.sendStatus(400);
    }
}
export async function listEvents(req, res) {
    const { q, categorie, asso } = req.query;
    const assos = await Association.find({ statut: 'active' }).sort({ nom: 1 });
    const filtre = { publie: true, asso: { $in: assos.map((a) => a._id) } };
    if (q) {
        filtre.title = { $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    }
    if (categorie) {
        filtre.categorie = String(categorie);
    }
    if (asso) {
        filtre.asso = String(asso);
    }
    const events = await Evenement.find(filtre).populate('asso').sort({ date: 1 });
    const categories = await Evenement.distinct('categorie', { publie: true });
    res.render('events', { events, assos, categories, q, categorie, asso });
}
export async function togglePublish(req, res) {
    const event = await Evenement.findById(req.params.id);
    if (!event) {
        return res.status(404).render('error', { error: 'Évènement introuvable' });
    }
    event.publie = !event.publie;
    await event.save();
    res.redirect(`/event/${event._id}`);
}
//# sourceMappingURL=evenementController.js.map