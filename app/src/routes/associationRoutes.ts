import { Router } from 'express';
import { createAsso, updateAsso, toggleAsso, deleteAsso } from '../controllers/associationController.js';
import { hasRole, canManageAsso } from '../middlewares/auth.js';
import { listAssos, showAsso, getUpdateAssoPage } from '../views/associationViews.js';

const assoRouter = Router();

assoRouter.get('/associations', listAssos);
assoRouter.get('/asso/:id', showAsso);
assoRouter.post('/createAsso', hasRole('admin'), createAsso);
assoRouter.get('/updateAsso/:id', canManageAsso, getUpdateAssoPage);
assoRouter.post('/updateAsso/:id', canManageAsso, updateAsso);
assoRouter.post('/asso/:id/statut', hasRole('admin'), toggleAsso);
assoRouter.post('/asso/:id/delete', hasRole('admin'), deleteAsso);

export default assoRouter;
