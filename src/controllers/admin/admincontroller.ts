import adminModel from "../../models/admin/adminModel.js";
import { type Response,type Request,type NextFunction } from "express";
import type {adminBody,resetPasswordBody,sendLinkBody} from "../../interface/admin/amdinInterface.js";
import ApiError from "../../utils/apiError.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import ApiResponse from "../../utils/apiResponse.js";
import { randomBytes } from "node:crypto";
import { RESET_TOKEN_EXPIRY_MS } from "../../constants/admin/admin.js";
import crypto from "crypto";

export const login=async(req:Request<{},any,adminBody>,res:Response,next:NextFunction)=>{
    const {email,password}=req.body;
    console.log(email,password);

    const isAdmin=await adminModel.findOne({email});

    if(!isAdmin){
         return ApiError.error(next,"Admin not found",403);
    }

    const hashPass=isAdmin.password;
    const isTrue:boolean=await bcrypt.compare(password,hashPass);
    if(isTrue==false){
           return ApiError.error(next,"Password is incorrect",400);
    }

        const secretKey=process.env.SECRET_KEY;
        if(!secretKey){
           return ApiError.error(next,"JWT secret key is not configured",500);
        }
        const genToken:string=jwt.sign({id:isAdmin._id.toString()},secretKey,{expiresIn: "1d"});
    
        const data=await adminModel.findByIdAndUpdate(
        isAdmin._id,
        {$set:{token:genToken}},
        {returnDocument:"after",runValidators:true}
        )
        .select("-password -resetPasswordToken -resetPasswordTokenExpires")
          
        ApiResponse.success(res,"Admin login successfuly",data);

}

export const sendLink=async(req:Request<{},any,sendLinkBody>,res:Response,next:NextFunction)=>{

    const {email}=req.body;
    const isAdmin=await adminModel.findOne({email});

    if(!isAdmin){
        return ApiError.error(next,"Admin not found",403);
    }

        const resetPassToken:string= randomBytes(8).toString("hex");

        //send email

        const hashToken=crypto.createHash("sha256").update(resetPassToken).digest("hex");
         
        isAdmin.resetPasswordToken = hashToken;
        isAdmin.resetPasswordTokenExpires = new Date(Date.now() + RESET_TOKEN_EXPIRY_MS);

        isAdmin.save();
         
        const resetLink:string=`${process.env.ADMIN_FRONTEND_URL}/admin/resetpassword?token=${resetPassToken}`
        // if email service add then i will remove reset link and token in response
        ApiResponse.success(res,"Link sent successfully on email",{resetLink , resetPassToken});
}

export const resetPassword=async(req:Request<{},any,resetPasswordBody>,res:Response,next:NextFunction)=>{

    const {resetPasswordToken,newPassword}=req.body;

    const hashToken=crypto.createHash("sha256").update(resetPasswordToken).digest("hex");

    const isAdmin=await adminModel.findOne({resetPasswordToken:hashToken , resetPasswordTokenExpires:{$gt:new Date()}});
    if(!isAdmin){
      return ApiError.error(next,"Invalid or epired reset Link",400);
    }
    const lastPasswordMatch=await bcrypt.compare(newPassword,isAdmin.password);
    if(lastPasswordMatch==true){
       return ApiError.error(next,"New password cannot be same as current password",400);
    }

    const hashedPassword= await bcrypt.hash(newPassword,12);
    isAdmin.password=hashedPassword;
    isAdmin.resetPasswordToken="";
    isAdmin.resetPasswordTokenExpires=null;

    await isAdmin.save();

    ApiResponse.success(res,"Reset password successfully");

}