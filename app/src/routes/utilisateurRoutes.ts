import { Router } from 'express'; 
import { listerUtilisateurs, trouverUtilisateurParId, showUsers, createUser } from '../controllers/utilisateurController.js';
import { validateForm } from '../validators/utilisateurValidators.js'

const router = Router();
router.get('/utilisateurs', listerUtilisateurs);
router.get('/utilisateurs/:id', trouverUtilisateurParId);
router.get('/html', showUsers);
router.post('/utilisateurs', validateForm, createUser);

/* LISTE DES ROUTES ET EVENTUELS FONCTIONS A REALISER




CRUD USERS
CREATE
router.get('/signup', getSignupPage);
router.post('/signup', createUser);
router.get('/login', getLoginPage);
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
router.get('/createAsso', getCreateAssoPage);
router.post('/createAsso', createAsso);

READ
router.get('/asso/:id', getAssociationByID);

UPDATE
router.get('/updateAsso', getUpdateAssoPage);
router.put('/updateAsso', updateAsso);

DELETE
router.delete('/asso/:id', deleteAsso);


CRUD EVENTS
CREATE
router.get('/createEvent', getCreateEventPage);
router.post('/createEvent', createEvent);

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