import mongoose from 'mongoose';
/* Jules (24/11/26) */
// Structure "Inscription"
const logSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true }, // On récupère aussi les evenements par ID (24/11/26 à 17h26)
    date: { type: Date, default: Date.now },
    statut: { type: String, default: 'inscrit' }
});
const Inscription = mongoose.model('Log', logSchema);
export default Inscription;
//# sourceMappingURL=Inscription.js.map