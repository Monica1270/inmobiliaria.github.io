import mongoose from 'mongoose';
import { config } from './config.js';

export const connectDB = async () => {
    try {
        await mongoose.connect(config.database.MONGO_URI, {
            dbName: config.database.DB_NAME
        });
        console.log(`✅ Conectado a MongoDB: ${config.database.DB_NAME}`);
    } catch (error) {
        console.error('❌ Error al conectar a MongoDB:', error.message);
        process.exit(1);
    }
};