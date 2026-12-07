import { Router } from 'express';
import { getProfil, updateProfil, deleteProfil } from '../controllers/profilController.js';
import { validateProfil } from '../validators/profilValidators.js';
import { isLoggedIn } from '../middlewares/auth.js';
const profilRouter = Router();
profilRouter.get('/profil', isLoggedIn, getProfil);
profilRouter.post('/profil', isLoggedIn, validateProfil, updateProfil);
profilRouter.post('/profil/delete', isLoggedIn, deleteProfil);
export default profilRouter;
//# sourceMappingURL=profilRoutes.js.map