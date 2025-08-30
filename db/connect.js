import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

const connection =mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.wfdrijo.mongodb.net/courses`);
console.log('Successfully connected');
export default mongoose;