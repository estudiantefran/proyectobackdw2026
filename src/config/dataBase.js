import mongoose from 'mongoose';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);

export async function conectionMongo() {
    try {
        console.log("Intentando conectar a:", process.env.URL_MONGO);

        await mongoose.connect(process.env.URL_MONGO, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("✅ Conexión exitosa con la base de datos");
    } catch (error) {
        console.log(error);
    }
}