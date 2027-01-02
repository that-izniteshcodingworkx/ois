
import {type Request,type Response,type NextFunction} from "express";
import userModel from "../models/userModel.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";
import stateModel from "../models/stateModel.js";
import cityModel from "../models/cityModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import {type signUpBody,type loginBody,type updateUserBody} from "../interface/userInterface.js";
import { OTP_COOLDOWN_MS } from "../constants/user.js";
import { issueOtpForUser } from "../utils/otp.js";
import congregationModel from "../models/congregationModel.js"

export const singUp=async(req:Request<{},{},signUpBody>,res:Response,next:NextFunction)=>{
    const {firstName,lastName,gender,email,password,stateId,cityId,congregation,zipCode}=req.body;

    const existingUser=await userModel.findOne({email});

    if (existingUser && existingUser.isOtpVerified) {
      return ApiError.error(next,"Email already registered",409);
    }
  
    const validState=await stateModel.findById(stateId);
  
    const validCity=await cityModel.findById(cityId);
    const validCongregation=await congregationModel.findById(congregation);
 
    if(!validState || !validCity ){
      return ApiError.error(next,"State or city id is invalid",404);
    }
    if(!validCongregation){
      return ApiError.error(next,"Congregation is invalid",404);
    }

    const saltRound=Number(process.env.SALT_ROUND);
    const salt=await bcrypt.genSalt(saltRound);
    const hashPassword=await bcrypt.hash(password,salt);

    const user = existingUser ?? new userModel();
    Object.assign(user, {
      firstName,
      lastName,
      gender,
      email,
      password: hashPassword,
      stateId,
      cityId,
      congregation,
      zipCode
    });

    const verifyToken = await issueOtpForUser(user);
    const {
      password: _password,
      otp: _otp,
      otpExpiry: _otpExpiry,
      otpLastSentAt: _otpLastSentAt,
      ...userResponse
    } = user.toObject();

    ApiResponse.success(res,"User registered; enter OTP to verify",{...userResponse, verifyToken});
}

export const Login=async(req:Request<{},{},loginBody>,res:Response,next:NextFunction)=>{
    const {email,password}=req.body;

    const userData=await userModel.findOne({email});
    if(!userData){
       return ApiError.error(next,"User not found",403);
    }

    const hassPass:string=userData.password;
    const isTrue=await bcrypt.compare(password,hassPass);
    if(isTrue==false){
      return ApiError.error(next,"Password is Invalid",400);
    }

    const secretKey=process.env.SECRET_KEY;
    if(!secretKey){
       return ApiError.error(next,"JWT secret key is not configured",500);
    }
    const genToken:string=jwt.sign({id:userData._id.toString()},secretKey,{expiresIn: "1d"});

    const updatedData=await userModel.findByIdAndUpdate(
    userData._id,
    {$set:{token:genToken}},
    {returnDocument:"after",runValidators:true}
    )
    .populate("stateId","stateName")
    .populate("cityId","cityName")
    .populate("congregation","name")
    .select("-password -otp -otpExpiry -otpLastSentAt -verifyToken")

    const state=updatedData?.stateId;
    const city=updatedData?.cityId;

    const responseData=updatedData?.toObject();
    if (responseData) {
      const {stateId,cityId,...userResponseData}=responseData;
      ApiResponse.success(res,"User Login Successfuly",{...userResponseData,state,city});
    }
}

export const getUser=async(req:Request,res:Response,next:NextFunction)=>{
    const list=await userModel.find({}).select("-password -otp -otpExpiry -otpLastSentAt -verifyToken");
    ApiResponse.success(res,"List are : ",list);
}

export const updateUser=async(req:Request<{userId:string}, {}, updateUserBody>,res:Response,next:NextFunction)=>{
   const userId=req.params.userId;
   
   const isUser=await userModel.findById({_id:userId});
   
   if(!isUser){
      return ApiError.error(next,"UserId ",404);
   }
   
   let count:number=0;
   for(const [key, value] of Object.entries(req.body)){
           if(isUser.get(key) === value ){
               count++;
           }
   }
   if(count==Object.keys(req.body).length){
         return ApiResponse.success(res,"This value is already save",200);
   }

   if(req.body.stateId){
        const {stateId}=req.body;
        const isValidState=await stateModel.findById({_id:stateId});
        if(!isValidState){
            return ApiError.error(next,"Invalid Stateid",404);
        }
   }

   if(req.body.cityId){
        const {cityId}=req.body;
        const isValidCity=await cityModel.findById({_id:cityId});
        if(!isValidCity){
            return ApiError.error(next,"Invalid Cityid",404);
        }
   }

   const updatedData=await userModel.findByIdAndUpdate(
    {_id:userId},
    {
        $set:req.body
    }
    ,
    {new:true,runValidators:true}
   )
    .populate("stateId","stateName")
    .populate("cityId","cityName")
    .select("-password -otp -otpExpiry -otpLastSentAt -verifyToken")

    const state=updatedData?.stateId;
    const city=updatedData?.cityId;

    const responseData=updatedData?.toObject();
    if (responseData) {
      const {stateId,cityId,...userResponseData}=responseData;
      ApiResponse.success(res,"User data updated successfuly",{...userResponseData,state,city});
    }
}

export const deleteUser=async(req:Request<{userId:string}>,res:Response,next:NextFunction)=>{
    const userId=req.params.userId;
   const isUser=await userModel.findById({_id:userId});

   if(!isUser){
      return ApiError.error(next,"UserId is not valid",404);
   }
   
   const deletedUser=await userModel.findByIdAndDelete(userId);
   ApiResponse.success(res,"User Deleted Successful");

}
