import express from "express";
import {login, sendLink ,resetPassword} from "../../controllers/admin/admincontroller.js";
import timeLimit from "../../middlewares/Admin/rateLimiterMiddleware.js"
import validateRequest from "../../middlewares/validateRequest.js";
import adminSchemas from "../../validation/admin/adminSchemas.js"

const adminRoute=express.Router();

adminRoute.post("/login",validateRequest(adminSchemas.login),login);
adminRoute.post("/sendLink",timeLimit,validateRequest(adminSchemas.sendLink),sendLink);
adminRoute.post("/resetPassword",validateRequest(adminSchemas.resetPassword),resetPassword);

export default adminRoute;

