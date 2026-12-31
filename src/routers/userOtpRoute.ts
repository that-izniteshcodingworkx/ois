import express from "express";
import { sendOTP, verifyOTP } from "../controllers/userOtp.js";
import validateRequest from "../middlewares/validateRequest.js";
import userOtpSchemas from "../validation/userOtpSchemas.js";

const userOtpRoute = express.Router();

userOtpRoute.post("/sendotp", validateRequest(userOtpSchemas.sendOTP), sendOTP);
userOtpRoute.post("/verifyotp", validateRequest(userOtpSchemas.verifyOTP), verifyOTP);

export default userOtpRoute;