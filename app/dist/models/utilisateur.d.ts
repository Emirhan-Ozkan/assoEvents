import mongoose from 'mongoose';
declare const Utilisateur: mongoose.Model<{
    name: string;
    email: string;
    password: string;
    role: "admin" | "etudiant" | "responsable";
    asso?: mongoose.Types.ObjectId | null;
    resetToken?: string | null;
    resetExpire?: NativeDate | null;
    createdAt: NativeDate;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    name: string;
    email: string;
    password: string;
    role: "admin" | "etudiant" | "responsable";
    asso?: mongoose.Types.ObjectId | null;
    resetToken?: string | null;
    resetExpire?: NativeDate | null;
    createdAt: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    name: string;
    email: string;
    password: string;
    role: "admin" | "etudiant" | "responsable";
    asso?: mongoose.Types.ObjectId | null;
    resetToken?: string | null;
    resetExpire?: NativeDate | null;
    createdAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    name: string;
    email: string;
    password: string;
    role: "admin" | "etudiant" | "responsable";
    asso?: mongoose.Types.ObjectId | null;
    resetToken?: string | null;
    resetExpire?: NativeDate | null;
    createdAt: NativeDate;
}, mongoose.Document<unknown, {}, {
    name: string;
    email: string;
    password: string;
    role: "admin" | "etudiant" | "responsable";
    asso?: mongoose.Types.ObjectId | null;
    resetToken?: string | null;
    resetExpire?: NativeDate | null;
    createdAt: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    name: string;
    email: string;
    password: string;
    role: "admin" | "etudiant" | "responsable";
    asso?: mongoose.Types.ObjectId | null;
    resetToken?: string | null;
    resetExpire?: NativeDate | null;
    createdAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    name: string;
    email: string;
    password: string;
    role: "admin" | "etudiant" | "responsable";
    asso?: mongoose.Types.ObjectId | null;
    resetToken?: string | null;
    resetExpire?: NativeDate | null;
    createdAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    name: string;
    email: string;
    password: string;
    role: "admin" | "etudiant" | "responsable";
    asso?: mongoose.Types.ObjectId | null;
    resetToken?: string | null;
    resetExpire?: NativeDate | null;
    createdAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Utilisateur;
//# sourceMappingURL=utilisateur.d.ts.map