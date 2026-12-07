import mongoose from 'mongoose';
declare const Inscription: mongoose.Model<{
    date: NativeDate;
    statut: string;
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    date: NativeDate;
    statut: string;
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    date: NativeDate;
    statut: string;
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    date: NativeDate;
    statut: string;
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
}, mongoose.Document<unknown, {}, {
    date: NativeDate;
    statut: string;
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    date: NativeDate;
    statut: string;
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    date: NativeDate;
    statut: string;
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    date: NativeDate;
    statut: string;
    user: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Inscription;
//# sourceMappingURL=Inscription.d.ts.map