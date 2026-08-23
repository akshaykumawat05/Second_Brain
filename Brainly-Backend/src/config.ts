import dotenv from 'dotenv';

dotenv.config();

export const JWT_PASSWORD = process.env.JWT_PASSWORD || "shreyansh bapna";
export const MONGODB_URL = process.env.MONGODB_URL || "mongodb+srv://shreyansh:Eshbp%402005@cluster0.2ek6toj.mongodb.net/Braily";
export const PORT = process.env.PORT || 3000;

