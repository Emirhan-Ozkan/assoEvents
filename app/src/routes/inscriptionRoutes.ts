import { Router } from 'express';
import { inscrire, annuler } from '../controllers/inscriptionController.js';
import { isLoggedIn, canManageEvent } from '../middlewares/auth.js';
import { mesInscriptions, listeInscrits } from '../views/inscriptionViews.js'; 

const inscriptionRouter = Router();

inscriptionRouter.post('/event/:id/inscription', isLoggedIn, inscrire);
inscriptionRouter.post('/inscription/:id/delete', isLoggedIn, annuler);
inscriptionRouter.get('/myEvents', isLoggedIn, mesInscriptions);
inscriptionRouter.get('/event/:id/inscrits', canManageEvent, listeInscrits);

export default inscriptionRouter;
