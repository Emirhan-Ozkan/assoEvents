import { Router } from 'express';
import { listEvents, togglePublish } from '../controllers/evenementController.js';
import { canManageEvent } from '../middlewares/auth.js';
const eventRouter = Router();
eventRouter.get('/', listEvents);
eventRouter.post('/event/:id/publier', canManageEvent, togglePublish);
export default eventRouter;
//# sourceMappingURL=evenementRoutes.js.map