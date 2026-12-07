import { Router } from 'express';
import { updateUserRole, deleteUser } from '../controllers/adminController.js';
import { hasRole } from '../middlewares/auth.js';
import { listUsers, dashboard } from '../views/adminViews.js';

const adminRouter = Router();

adminRouter.get('/', hasRole('admin', 'responsable'), dashboard);
adminRouter.get('/users', hasRole('admin'), listUsers);
adminRouter.post('/users/:id', hasRole('admin'), updateUserRole);
adminRouter.post('/users/:id/delete', hasRole('admin'), deleteUser);

export default adminRouter;
