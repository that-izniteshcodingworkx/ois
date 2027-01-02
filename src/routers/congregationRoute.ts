import express from "express";
import { addCongregation,getCongregation } from "../controllers/congregationController.js";
import validateRequest from "../middlewares/validateRequest.js";
import congregationSchema from "../validation/congregationSchemas.js";

const congregationRouter=express.Router();

congregationRouter.get("/getcongregation",validateRequest(congregationSchema.getCongregation),getCongregation);
congregationRouter.post("/addcongregation",validateRequest(congregationSchema.addCongregation),addCongregation);

export default congregationRouter;