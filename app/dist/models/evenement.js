import mongoose from 'mongoose';
/* Jules (24/11/26) */
// Structure "evenement"
const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    lieu: { type: String, required: true },
    capacite: { type: Number, required: true, min: 1 },
    categorie: { type: String },
    asso: { type: mongoose.Schema.Types.ObjectId, ref: 'Asso', required: true }, // On récupère les assos par ID (24/11/26 à 17h24)
    publie: { type: Boolean, default: false }
});
const Evenement = mongoose.model('Event', eventSchema);
export default Evenement;
//# sourceMappingURL=Evenement.js.map