import express from "express";
import { createProduct, getProducts } from "../controllers/product.controller.js";

export const productRouter=express.Router();


productRouter.post("/",createProduct);
productRouter.get("/",getProducts);