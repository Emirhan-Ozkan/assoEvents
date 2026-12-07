import { Router } from 'express';
import { inscrire, annuler, mesInscriptions, listeInscrits } from '../controllers/inscriptionController.js';
import { isLoggedIn, canManageEvent } from '../middlewares/auth.js';
const inscriptionRouter = Router();
inscriptionRouter.post('/event/:id/inscription', isLoggedIn, inscrire);
inscriptionRouter.post('/inscription/:id/delete', isLoggedIn, annuler);
inscriptionRouter.get('/myEvents', isLoggedIn, mesInscriptions);
inscriptionRouter.get('/event/:id/inscrits', canManageEvent, listeInscrits);
export default inscriptionRouter;
//# sourceMappingURL=inscriptionRoutes.js.map