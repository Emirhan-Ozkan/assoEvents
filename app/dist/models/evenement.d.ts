import mongoose from 'mongoose';
declare const Evenement: mongoose.Model<{
    title: string;
    date: NativeDate;
    description: string;
    lieu: string;
    capacite: number;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
    categorie?: string | null;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    title: string;
    date: NativeDate;
    description: string;
    lieu: string;
    capacite: number;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
    categorie?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    title: string;
    date: NativeDate;
    description: string;
    lieu: string;
    capacite: number;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    title: string;
    date: NativeDate;
    description: string;
    lieu: string;
    capacite: number;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
    categorie?: string | null;
}, mongoose.Document<unknown, {}, {
    title: string;
    date: NativeDate;
    description: string;
    lieu: string;
    capacite: number;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
    categorie?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    title: string;
    date: NativeDate;
    description: string;
    lieu: string;
    capacite: number;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    title: string;
    date: NativeDate;
    description: string;
    lieu: string;
    capacite: number;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    title: string;
    date: NativeDate;
    description: string;
    lieu: string;
    capacite: number;
    asso: mongoose.Types.ObjectId;
    publie: boolean;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Evenement;
//# sourceMappingURL=Evenement.d.ts.map