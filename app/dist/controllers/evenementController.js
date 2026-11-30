import path from 'path';
import { fileURLToPath } from 'url';
import Evenement from '../models/evenement.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export async function createEvent(req, res) {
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
//# sourceMappingURL=evenementController.js.map