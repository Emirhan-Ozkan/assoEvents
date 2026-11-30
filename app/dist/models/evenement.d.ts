import mongoose from 'mongoose';
declare const Evenement: mongoose.Model<{
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    asso: string;
    date?: NativeDate | null;
    categorie?: string | null;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    asso: string;
    date?: NativeDate | null;
    categorie?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    asso: string;
    date?: NativeDate | null;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    asso: string;
    date?: NativeDate | null;
    categorie?: string | null;
}, mongoose.Document<unknown, {}, {
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    asso: string;
    date?: NativeDate | null;
    categorie?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    asso: string;
    date?: NativeDate | null;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    asso: string;
    date?: NativeDate | null;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    asso: string;
    date?: NativeDate | null;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Evenement;
//# sourceMappingURL=evenement.d.ts.map