import { Router } from 'express'; 
import { listerUtilisateurs, trouverUtilisateurParId, showUsers, createUser } from '../controllers/utilisateurController.js';
import { validateForm } from '../validators/utilisateurValidators.js';
import { getSignupPage, getCreateAssoPage, getLoginPage, getCreateEventPage } from '../views/views.js';
import { createEvent } from "../controllers/evenementController.js";

const router = Router();
/*
router.get('/utilisateurs', listerUtilisateurs);
router.get('/utilisateurs/:id', trouverUtilisateurParId);
router.get('/html', showUsers);
router.post('/utilisateurs', validateForm, createUser);
*/

router.get('/signup', getSignupPage);
router.get('/createAsso', getCreateAssoPage);
router.get('/login', getLoginPage);
router.get('/createEvent', getCreateEventPage);

router.post('/createEvent', createEvent);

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
router.get('/event/:id', getEventByID);
router.get('/', getEvents);

UPDATE
router.get('/updateEvent', getUpdateEventPage);
router.put('/updateEvent', updateEvent);

DELETE
router.delete('/event/:id', deleteEvent);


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