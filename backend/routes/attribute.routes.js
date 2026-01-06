import express from "express";
import { createAttribute, getAttributes } from "../controllers/attribute.controller.js";

export const attributeRouter=express.Router();

attributeRouter.get("/",getAttributes);
attributeRouter.post("/",createAttribute);