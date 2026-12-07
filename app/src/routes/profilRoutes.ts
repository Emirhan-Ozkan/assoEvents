import { Router } from 'express';
import { updateProfil, deleteProfil } from '../controllers/profilController.js';
import { validateProfil } from '../validators/profilValidators.js';
import { isLoggedIn } from '../middlewares/auth.js';
import { getProfil } from '../views/profilViews.js';

const profilRouter = Router();

profilRouter.get('/profil', isLoggedIn, getProfil);
profilRouter.post('/profil', isLoggedIn, validateProfil, updateProfil);
profilRouter.post('/profil/delete', isLoggedIn, deleteProfil);

export default profilRouter;
