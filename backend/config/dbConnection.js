import mongoose from "mongoose";

export const connectMongoDb=async()=>{
    try {
        const mongoUrl=process.env.MONGODB_URL
        await mongoose.connect(mongoUrl,{
            dbName:"Filters"
        });
        console.log("Mongodb connected successfully");
    } catch (error) {
        console.log("Error in mongodb connection",error);
    }
}