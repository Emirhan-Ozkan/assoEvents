import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from './config/database.js';
import Utilisateur from './models/utilisateur.js';
await connectDB();
const email = 'admin@assoevents.fr';
const exist = await Utilisateur.findOne({ email });
if (exist) {
    console.log('Le compte admin existe déjà');
}
else {
    const password = await bcrypt.hash('admin123', 10);
    await Utilisateur.create({ name: 'Admin', email, password, role: 'admin' });
    console.log('Compte admin créé : admin@assoevents.fr / admin123');
}
await mongoose.disconnect();
//# sourceMappingURL=seed.js.map