import mongoose from 'mongoose';
export async function connectDB() {
    try {
        await mongoose.connect('mongodb://localhost:27017/assoEvents');
        console.log("Connecté à MongoDB");
    }
    catch (error) {
        console.log("Erreur serveur");
        console.log(error);
    }
    ;
}
//# sourceMappingURL=database.js.map