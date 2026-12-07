import { Router } from 'express';
import { listUsers, updateUserRole, deleteUser, dashboard } from '../controllers/adminController.js';
import { hasRole } from '../middlewares/auth.js';
const adminRouter = Router();
adminRouter.get('/', hasRole('admin', 'responsable'), dashboard);
adminRouter.get('/users', hasRole('admin'), listUsers);
adminRouter.post('/users/:id', hasRole('admin'), updateUserRole);
adminRouter.post('/users/:id/delete', hasRole('admin'), deleteUser);
export default adminRouter;
//# sourceMappingURL=adminRoutes.js.map