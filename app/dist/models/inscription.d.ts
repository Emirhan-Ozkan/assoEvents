import mongoose from 'mongoose';
declare const Inscription: mongoose.Model<{
    date: NativeDate;
    event: number;
    user: string;
    statut?: string | null;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    date: NativeDate;
    event: number;
    user: string;
    statut?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    date: NativeDate;
    event: number;
    user: string;
    statut?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    date: NativeDate;
    event: number;
    user: string;
    statut?: string | null;
}, mongoose.Document<unknown, {}, {
    date: NativeDate;
    event: number;
    user: string;
    statut?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    date: NativeDate;
    event: number;
    user: string;
    statut?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    date: NativeDate;
    event: number;
    user: string;
    statut?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    date: NativeDate;
    event: number;
    user: string;
    statut?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Inscription;
//# sourceMappingURL=inscription.d.ts.map