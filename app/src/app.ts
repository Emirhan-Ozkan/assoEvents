import express, { Request, Response, NextFunction } from 'express'; 
import router from "./routes/utilisateurRoutes.js";
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/database.js';
import cookieParser from 'cookie-parser';
import authRouter from './routes/authRoutes.js';
import { loadUser } from './middlewares/auth.js';
import assoRouter from './routes/associationRoutes.js';
import adminRouter from './routes/adminRoutes.js';
import eventRouter from './routes/evenementRoutes.js';
import inscriptionRouter from './routes/inscriptionRoutes.js';
import profilRouter from './routes/profilRoutes.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express(); 
const port = 3000; 
 
// 1er middleware : logger 
function logger(req: Request, res: Response, next: NextFunction) { 
  const now = new Date().toISOString(); 
  console.log(`[${now}] ${req.method} ${req.url}`); 
  next(); // passe au middleware suivant 
} 
 
// 2e middleware : chronomètre 
function timer(req: Request, res: Response, next: NextFunction) { 
  const start = Date.now(); 
  // res.on() permet d'agir quand la réponse est terminée 
  res.on('finish', () => { 
    const duration = Date.now() - start; 
    console.log(`→ Temps de traitement : ${duration} ms`); 
  }); 
  next(); 
} 

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(loadUser);
// Activation des deux middleware globaux 
app.use(logger); 
app.use(timer); 
app.use('/', router);
app.use('/', authRouter);
app.use('/', assoRouter);
app.use('/', eventRouter);
app.use('/', inscriptionRouter);
app.use('/', profilRouter);
app.use('/admin', adminRouter);
app.use('/public', express.static(path.join(__dirname, '../public')));
 
// 404
app.use((req, res) => { 
  res.status(404).render('error', { error: "Page non trouvée" });
});

// Middleware d'erreurs
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.message);
  if (err.name === 'CastError') {
    return res.status(404).render('error', { error: 'Élément introuvable' });
  }
  res.status(500).render('error', { error: 'Erreur interne du serveur' });
}); 
 
app.listen(port, () => { 
  console.log(`Serveur démarré sur http://localhost:${port}`); 
}); 

app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));

connectDB();