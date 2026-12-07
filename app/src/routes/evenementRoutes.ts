import { Router } from 'express';
import { togglePublish } from '../controllers/evenementController.js';
import { canManageEvent } from '../middlewares/auth.js';
import { listEvents } from '../views/views.js';

const eventRouter = Router();

eventRouter.get('/', listEvents);
eventRouter.post('/event/:id/publier', canManageEvent, togglePublish);

export default eventRouter;
