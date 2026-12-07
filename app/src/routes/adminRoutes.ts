import { Router } from 'express';
import { listUsers, updateUserRole } from '../controllers/adminController.js';
import { hasRole } from '../middlewares/auth.js';

const adminRouter = Router();

adminRouter.get('/users', hasRole('admin'), listUsers);
adminRouter.post('/users/:id', hasRole('admin'), updateUserRole);

export default adminRouter;
