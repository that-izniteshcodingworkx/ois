import {type Request,type Response,type NextFunction} from "express";
import cityModel from "../models/cityModel.js";
import ApiResponse from "../utils/apiResponse.js";
import type { cityData, updateCityBody } from "../interface/cityInterface.js";
import ApiError from "../utils/apiError.js";
import mongoose from "mongoose";
import stateModel from "../models/stateModel.js";

export const addCity = async (req: Request<{}, unknown, cityData>, res: Response,next:NextFunction) => {
    const {cityName,stateId}=req.body;
      const isName=await cityModel.findOne({cityName});
      if(isName){
        return ApiError.error(next,"cityname already exists",409);
      }  
    const city=await cityModel.insertOne({cityName,stateId});
    ApiResponse.success(res,"City added succesfuly",city);
}

export const getCities = async (req: Request, res: Response,next:NextFunction) => {
    const cityList=await cityModel.find({});

    ApiResponse.success(res,"Cities retrieved successfully",cityList);
    }

export const getCityByStateId=async (req: Request<{stateId:string}>, res: Response,next:NextFunction) => {
    const stateId=req.params.stateId;

    const boolval=mongoose.Types.ObjectId.isValid(stateId);

    if(boolval==false){
       return ApiError.error(next,"invalid StateId",400);
    }

    const isState=await stateModel.findById({_id:stateId});
    if(!isState){
       return ApiError.error(next,"state is not found",404);
    }

    const data=await cityModel.find({stateId});

    ApiResponse.success(res,'City list find successful',data);

}

export const deleteCity=async (req:Request<{cityId:string}>,res:Response,next:NextFunction)=>{

     const cityId=req.params.cityId;
    const boolval=mongoose.Types.ObjectId.isValid(cityId);

    if(boolval==false){
      return ApiError.error(next,"invalid CityId",400);
    }

    const isCity=await cityModel.findById({_id:cityId});
    if(!isCity){
       return ApiError.error(next,"state is not found",404);
    }

    const data=await cityModel.deleteOne({_id:cityId});
    ApiResponse.success(res,"city is deleted succesfull");
}

export const updateCity=async(req:Request<{cityId:string}, unknown, updateCityBody>,res:Response,next:NextFunction)=>{
    const cityId=req.params.cityId;

     const boolval=mongoose.Types.ObjectId.isValid(cityId);

    if(boolval==false){
       return ApiError.error(next,"invalid CityId",400);
    }

    const isCity=await cityModel.findById({_id:cityId});
    if(!isCity){
       return ApiError.error(next,"city is not found",404);
    }

    const {cityName}=req.body;
    const data=await cityModel.findByIdAndUpdate({_id:cityId},{cityName}, { new: true, runValidators: true });
    ApiResponse.success(res,'Updated successful',data);
}
