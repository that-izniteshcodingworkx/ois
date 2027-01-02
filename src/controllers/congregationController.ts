import {type Request,type Response , type NextFunction} from "express"
import congregationModel from "../models/congregationModel.js"
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import type { addCongregationBody } from "../interface/congregationInterface.js";

export const  addCongregation=async(req:Request<{}, {}, addCongregationBody>,res:Response,next:NextFunction)=>{
       const {name,zipCode}=req.body;
       const isValid=await congregationModel.findOne({name});
       if(isValid){
        return ApiError.error(next,"Congregation is already exist,so you must select already exist Congregation",409);
       }
       const data=await congregationModel.insertOne({name,zipCode});

       ApiResponse.success(res,"congregation has been added successfully",data);

}
export const getCongregation=async(req:Request,res:Response,next:NextFunction)=>{
    const data=await congregationModel.find({});
    ApiResponse.success(res,"Fetched congregation data successfully",data);
}