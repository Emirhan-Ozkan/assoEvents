import { Router } from 'express';
import { togglePublish } from '../controllers/evenementController.js';
import { canManageEvent } from '../middlewares/auth.js';
import { listEvents } from '../views/views.js';
import { createEvent, updateEvent, deleteEvent } from "../controllers/evenementController.js";
import { showEvent, getUpdateEventPage } from '../views/views.js';

const eventRouter = Router();

eventRouter.get('/', listEvents);
eventRouter.post('/event/:id/publier', canManageEvent, togglePublish);
eventRouter.post('/createEvent', createEvent);
eventRouter.get('/event/:id', showEvent);
eventRouter.get('/updateEvent/:id', getUpdateEventPage);
eventRouter.put('/updateEvent/:id', updateEvent);
eventRouter.delete('/event/:id', deleteEvent);
export default eventRouter;
