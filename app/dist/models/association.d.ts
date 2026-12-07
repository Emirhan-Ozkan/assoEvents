import mongoose from 'mongoose';
declare const Association: mongoose.Model<{
    nom: string;
    description: string;
    contact: string;
    logo?: string | null;
    statut: "active" | "inactive";
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    nom: string;
    description: string;
    contact: string;
    logo?: string | null;
    statut: "active" | "inactive";
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    nom: string;
    description: string;
    contact: string;
    logo?: string | null;
    statut: "active" | "inactive";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    nom: string;
    description: string;
    contact: string;
    logo?: string | null;
    statut: "active" | "inactive";
}, mongoose.Document<unknown, {}, {
    nom: string;
    description: string;
    contact: string;
    logo?: string | null;
    statut: "active" | "inactive";
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    nom: string;
    description: string;
    contact: string;
    logo?: string | null;
    statut: "active" | "inactive";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    nom: string;
    description: string;
    contact: string;
    logo?: string | null;
    statut: "active" | "inactive";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    nom: string;
    description: string;
    contact: string;
    logo?: string | null;
    statut: "active" | "inactive";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Association;
//# sourceMappingURL=Association.d.ts.map