import { type Request, type Response, type NextFunction } from "express";
import bcrypt from "bcrypt";
import userModel from "../models/userModel.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import type { sendOTPBody, verifyOTPBody } from "../interface/userInterface.js";
import { OTP_COOLDOWN_MS } from "../constants/user.js";
import { issueOtpForUser } from "../utils/otp.js";

export const sendOTP = async (
  req: Request<{}, {}, sendOTPBody>,
  res: Response,
  next: NextFunction
) => {
  const { email } = req.body;
  const user = await userModel.findOne({ email });

  if (!user) {
    return ApiError.error(next, "User not found", 404);
  }


  if (user.isOtpVerified) {
    return ApiError.error(next, "Account is already verified", 400);
  }

  if (
    user.otpLastSentAt &&
    Date.now() - user.otpLastSentAt.getTime() < OTP_COOLDOWN_MS
  ) {
    return ApiError.error(next, "Please wait 60 seconds before resending OTP", 429);
  }

  const verifyToken = await issueOtpForUser(user);
  ApiResponse.success(res, "OTP resent successfully", { verifyToken });
};

export const verifyOTP = async (
  req: Request<{}, {}, verifyOTPBody>,
  res: Response,
  next: NextFunction
) => {
  const { verifyToken, otp } = req.body;
  const user = await userModel.findOne({ verifyToken });

  if (!user) {
    return ApiError.error(next, "Invalid or expired verification token", 401);
  }

  if (!user.otp ) {
    return ApiError.error(next, "Please request OTP first", 400);
  }
  
  if (user.otpExpiry && user.otpExpiry.getTime() <= Date.now()) {
    // user.otp = "";
    // user.otpExpiry = null;
    // await user.save();
    return ApiError.error(next, "OTP expired. Please resend again", 400);
  }

  const isValid = await bcrypt.compare(otp, user.otp);
  if (!isValid) {
    return ApiError.error(next, "OTP is invalid", 401);
  }

  user.otp = "";
  user.otpExpiry = null;
  user.otpLastSentAt = null;
  user.verifyToken = "";
  user.isOtpVerified=true;
  await user.save();

  ApiResponse.success(res, "Email verified successfully");
};
