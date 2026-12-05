import mongoose from 'mongoose';
declare const Evenement: mongoose.Model<{
    date: NativeDate;
    asso: mongoose.Types.ObjectId;
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    publie: boolean;
    categorie?: string | null;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    date: NativeDate;
    asso: mongoose.Types.ObjectId;
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    publie: boolean;
    categorie?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    date: NativeDate;
    asso: mongoose.Types.ObjectId;
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    publie: boolean;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    date: NativeDate;
    asso: mongoose.Types.ObjectId;
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    publie: boolean;
    categorie?: string | null;
}, mongoose.Document<unknown, {}, {
    date: NativeDate;
    asso: mongoose.Types.ObjectId;
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    publie: boolean;
    categorie?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    date: NativeDate;
    asso: mongoose.Types.ObjectId;
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    publie: boolean;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    date: NativeDate;
    asso: mongoose.Types.ObjectId;
    description: string;
    title: string;
    lieu: string;
    capacite: number;
    publie: boolean;
    categorie?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    date: NativeDate;
    asso: mongoose.Types.ObjectId;
    description: string;
    title: string;
    lieu: string;
    capacite: number;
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