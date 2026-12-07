import mongoose from 'mongoose';
declare const Evenement: mongoose.Model<{
    title: string;
    description: string;
    date: NativeDate;
    lieu: string;
    capacite: number;
    categorie?: string | null;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    title: string;
    description: string;
    date: NativeDate;
    lieu: string;
    capacite: number;
    categorie?: string | null;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    title: string;
    description: string;
    date: NativeDate;
    lieu: string;
    capacite: number;
    categorie?: string | null;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    title: string;
    description: string;
    date: NativeDate;
    lieu: string;
    capacite: number;
    categorie?: string | null;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
}, mongoose.Document<unknown, {}, {
    title: string;
    description: string;
    date: NativeDate;
    lieu: string;
    capacite: number;
    categorie?: string | null;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    title: string;
    description: string;
    date: NativeDate;
    lieu: string;
    capacite: number;
    categorie?: string | null;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    title: string;
    description: string;
    date: NativeDate;
    lieu: string;
    capacite: number;
    categorie?: string | null;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    title: string;
    description: string;
    date: NativeDate;
    lieu: string;
    capacite: number;
    categorie?: string | null;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Evenement;
//# sourceMappingURL=Evenement.d.ts.map