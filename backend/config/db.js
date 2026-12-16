import mongoose from "mongoose";

export const connectDB=async()=>{
    await mongoose.connect("mongodb+srv://poorani24official_db_user:GnZg1mS7WsyGmo8x@cluster0.ds31dkr.mongodb.net/")
    .then(()=>console.log("DB CONNECTED"));  
}