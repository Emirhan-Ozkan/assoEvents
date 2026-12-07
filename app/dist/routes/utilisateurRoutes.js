import { Router } from 'express';
import { getSignupPage, getCreateAssoPage, getLoginPage, getCreateEventPage, showEvent, getUpdateEventPage } from '../views/views.js';
import { createEvent, updateEvent, deleteEvent } from "../controllers/evenementController.js";
import { hasRole, canCreateEvent, canManageEvent } from "../middlewares/auth.js";
const router = Router();
/*
router.get('/utilisateurs', listerUtilisateurs);
router.get('/utilisateurs/:id', trouverUtilisateurParId);
router.get('/html', showUsers);
router.post('/utilisateurs', validateForm, createUser);
*/
router.get('/signup', getSignupPage);
router.get('/createAsso', hasRole('admin'), getCreateAssoPage);
router.get('/login', getLoginPage);
router.get('/createEvent', canCreateEvent, getCreateEventPage);
router.post('/createEvent', canCreateEvent, createEvent);
router.get('/event/:id', showEvent);
router.get('/updateEvent/:id', canManageEvent, getUpdateEventPage);
router.put('/updateEvent/:id', canManageEvent, updateEvent);
router.delete('/event/:id', canManageEvent, deleteEvent);
/* LISTE DES ROUTES ET EVENTUELS FONCTIONS A REALISER




CRUD USERS
CREATE
router.post('/signup', createUser);
router.post('/login', login);

READ
router.get('/user/:id', getUserByID);

UPDATE
router.get('/updateUser', getUpdateUserPage);
router.put('/updateUser', updateUser);

DELETE
router.delete('/user/:id', deleteUser);


CRUD ASSOS
CREATE
router.post('/createAsso', createAsso);

READ
router.get('/asso/:id', getAssociationByID);

UPDATE
router.get('/updateAsso', getUpdateAssoPage);
router.put('/updateAsso', updateAsso);

DELETE
router.delete('/asso/:id', deleteAsso);


CRUD EVENTS

READ
router.get('/', getEvents); (à la fin)



CRUD INSCRIPTIONS
CREATE
router.post('/event/:id', signUpEvent);

READ
router.get('/inscription/:id', getInscription);
router.get('/myEvents', getAllSignedUpEvents);

UPDATE / DELETE (même chose)
router.delete('/inscription/:id', deleteInscription);
*/
export default router;
//# sourceMappingURL=utilisateurRoutes.js.map