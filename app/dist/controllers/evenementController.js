import Evenement from '../models/Evenement.js';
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
        res.redirect(303, `/`);
        return res;
    }
    catch (err) {
        console.log(err);
        return res.sendStatus(400);
    }
}
//# sourceMappingURL=evenementController.js.map