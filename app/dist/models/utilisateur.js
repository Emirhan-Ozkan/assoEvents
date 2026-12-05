import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['etudiant', 'responsable', 'admin'], default: 'etudiant' },
    asso: { type: mongoose.Schema.Types.ObjectId, ref: 'Asso' },
    resetToken: { type: String },
    resetExpire: { type: Date },
    createdAt: { type: Date, default: Date.now }
});
const Utilisateur = mongoose.model('User', userSchema);
export default Utilisateur;
//# sourceMappingURL=utilisateur.js.map