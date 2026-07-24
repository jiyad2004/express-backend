import mongoose from 'mongoose'   //connecting for database
import dotenv from 'dotenv'

dotenv.config()

export default async function connection() {
    
    const db=await mongoose.connect(process.env.DB_URL);
    console.log('mongo db connected');
    return db
    

}