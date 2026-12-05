import mongoose from 'mongoose';
declare const Inscription: mongoose.Model<{
    date: NativeDate;
    event: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    statut: string;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    date: NativeDate;
    event: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    statut: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    date: NativeDate;
    event: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    statut: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    date: NativeDate;
    event: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    statut: string;
}, mongoose.Document<unknown, {}, {
    date: NativeDate;
    event: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    statut: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    date: NativeDate;
    event: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    statut: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    date: NativeDate;
    event: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    statut: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    date: NativeDate;
    event: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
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