import mongoose from 'mongoose';
declare const Inscription: mongoose.Model<{
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
    date: NativeDate;
    statut: string;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
    date: NativeDate;
    statut: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
    date: NativeDate;
    statut: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
    date: NativeDate;
    statut: string;
}, mongoose.Document<unknown, {}, {
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
    date: NativeDate;
    statut: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
    date: NativeDate;
    statut: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
    date: NativeDate;
    statut: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
    date: NativeDate;
    statut: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Inscription;
//# sourceMappingURL=Inscription.d.ts.map