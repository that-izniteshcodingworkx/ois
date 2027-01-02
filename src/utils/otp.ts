import bcrypt from "bcrypt";
import { randomBytes } from "node:crypto";
import {  OTP_EXPIRY_MS } from "../constants/user.js";

type OtpUser = {
    otp?: string;
    otpExpiry?: Date | null;
    otpLastSentAt?: Date | null;
    verifyToken?: string;
    save: () => Promise<unknown>;
};

export const issueOtpForUser = async (user: OtpUser): Promise<string> => {
    const now = Date.now();
    const verifyToken = randomBytes(8).toString("hex");

    // use fns to send the email 
    // original otp send and hashed it and store to the database

    user.otp = await bcrypt.hash("0000", 10);
    user.otpExpiry = new Date(now + OTP_EXPIRY_MS);
    user.otpLastSentAt = new Date(now);
    user.verifyToken = verifyToken;

    await user.save();

    return verifyToken;
};
