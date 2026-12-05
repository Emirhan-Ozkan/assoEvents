import { Router } from 'express';
import { listAssos, showAsso, createAsso, getUpdateAssoPage, updateAsso, toggleAsso, deleteAsso } from '../controllers/associationController.js';
import { isLoggedIn } from '../middlewares/auth.js';
const assoRouter = Router();
assoRouter.get('/associations', listAssos);
assoRouter.get('/asso/:id', showAsso);
assoRouter.post('/createAsso', isLoggedIn, createAsso);
assoRouter.get('/updateAsso/:id', isLoggedIn, getUpdateAssoPage);
assoRouter.post('/updateAsso/:id', isLoggedIn, updateAsso);
assoRouter.post('/asso/:id/statut', isLoggedIn, toggleAsso);
assoRouter.post('/asso/:id/delete', isLoggedIn, deleteAsso);
export default assoRouter;
//# sourceMappingURL=associationRoutes.js.map