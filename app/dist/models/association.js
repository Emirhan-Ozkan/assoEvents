import mongoose from 'mongoose';
/* Jules (24/11/26) */
// Structure "association"
const assoSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    description: { type: String, required: true },
    contact: { type: String, required: true },
    logo: { type: Image },
    statut: { type: String }
});
const Association = mongoose.model('Asso', assoSchema);
export default Association;
//# sourceMappingURL=association.js.map