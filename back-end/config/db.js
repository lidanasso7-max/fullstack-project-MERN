import mongoose from "mongoose";
import dns from "node:dns";
import dotenv from "dotenv"

dotenv.config()

const connectDB = async()=>{
    try{
        dns.setServers(["1.1.1.1", "1.0.0.1"])
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database connected successfully")
    }catch(err){
        console.error('Database connection error' , err.message)
        process.exit(1)
    }
}

export default connectDB