PROJET ASSOEVENTS

Le projet utilise un modèle MVC en node.js, fonctionne avec TypeScript transpilé en JavaScript.

Avant de lancer le programme, il est essentiel d'installer les packages suivants ainsi que leurs types si besoin:
PACKAGES:

typescript: langage TypeScript
ts-node: TypeScript sous node.js
nodemon: Relance le serveur à chaque modification
express: Express.js
express-validator: module Express.js avec validateurs de saisie (ici nom et email)
ejs: Vues EJS, pour avoir des sites dynamiques sans utiliser Javascript
mongodb/mongoose: Bases de données
bcryptjs: Hashage/Vérification de mots de passes
cookie-parser: Lecture des cookies
jsonwebtoken: cookies pour l'authentification

TYPES:
@types/cookie-parser
@types/express
@types/jsonwebtoken
@types/node


LA STRUCTURE MODEL VIEW CONTROLLER :

M - Modèle

Définissent les schémas de chaque document dans la base de données: Utilisateur, Association, Evenement et Inscription

V - Vue

Elles permettent de définir la structure de chaque page. Ici, elles sont en EJS pour pouvoir ajouter des données sans utiliser Javascript.

C - Controleur

Toute la logique serveur : CRUD pour tout les objets, l'authentification et le rôle admin.

Autres :

/routes/: Définissent quels pages appellent quels fonctions serveur
/config/: Configurent la base de donnée et les cookies JWT
/validators/: Valident les requêtes des utilisateurs
/middlewares/: Les middlewares spécialisés pour l'authentification
