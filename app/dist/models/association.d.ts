import mongoose from 'mongoose';
declare const Association: mongoose.Model<{
    description: string;
    nom: string;
    contact: string;
    statut: "active" | "inactive";
    logo?: string | null;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    description: string;
    nom: string;
    contact: string;
    statut: "active" | "inactive";
    logo?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    description: string;
    nom: string;
    contact: string;
    statut: "active" | "inactive";
    logo?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    description: string;
    nom: string;
    contact: string;
    statut: "active" | "inactive";
    logo?: string | null;
}, mongoose.Document<unknown, {}, {
    description: string;
    nom: string;
    contact: string;
    statut: "active" | "inactive";
    logo?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    description: string;
    nom: string;
    contact: string;
    statut: "active" | "inactive";
    logo?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    description: string;
    nom: string;
    contact: string;
    statut: "active" | "inactive";
    logo?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    description: string;
    nom: string;
    contact: string;
    statut: "active" | "inactive";
    logo?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Association;
//# sourceMappingURL=Association.d.ts.map