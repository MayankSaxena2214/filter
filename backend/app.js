import express from "express";
import { connectMongoDb } from "./config/dbConnection.js";
import { productRouter } from "./routes/product.routes.js";
import { attributeRouter } from "./routes/attribute.routes.js";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());
connectMongoDb();
app.get("/",(req,res,next)=>{
    return res.status(200).json({
        success:true,
        message:"Home page route called"
    })
});

app.use("/api/v1/product",productRouter);
app.use("/api/v1/attribute",attributeRouter);
app.listen(7000,()=>{
    console.log("App is listening on the port ",7000);
})