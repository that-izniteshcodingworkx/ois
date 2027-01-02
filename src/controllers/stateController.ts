import {type Response,type Request, type NextFunction} from "express";
import stateModel from "../models/stateModel.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";
import type { stateData, updateStateBody } from "../interface/stateInterface.js";
import mongoose from "mongoose"

export const getStates = async (req: Request, res: Response,next:NextFunction) => {
    const stateList=await stateModel.find({});

    ApiResponse.success(res,"List of state are : ",stateList);
}

export const addState = async (req: Request<{}, unknown, stateData>, res: Response,next:NextFunction) => {
    
      const {stateName,stateCode}=req.body;
      // console.log(req.body.length);
      const isName=await stateModel.findOne({stateName});
      const isCode=await stateModel.findOne({stateCode});
      if(isName || isCode){
       return  ApiError.error(next,"State or StateCode already exists",409);
      }
      const state=await stateModel.insertOne({stateName,stateCode});
      ApiResponse.success(res, 'State added succesfuly', state);
}

export const DeleteState = async (req: Request<{stateId:string}>, res: Response,next:NextFunction) => {
    const stateId=req.params.stateId;

    const boolval=mongoose.Types.ObjectId.isValid(stateId);

    if(boolval==false){
       return ApiError.error(next,"invalid stateId",400);
    }

    const isState=await stateModel.findById({_id:stateId});
    if(!isState){
       return ApiError.error(next,"state is not found",404);
    }
    const state=await stateModel.deleteOne({stateId});
    ApiResponse.success(res, 'State deleted succesfuly');
}

export const updateState = async (req: Request<{stateId:string}, unknown, updateStateBody>, res: Response,next:NextFunction) => {
    const stateId=req.params.stateId;
    
    const boolval=mongoose.Types.ObjectId.isValid(stateId);

    if(boolval==false){
       return ApiError.error(next,"invalid stateId",400);
    }

    const isState=await stateModel.findById({_id:stateId});
    if(!isState){
       return ApiError.error(next,"state is not found",404);
    }

    const {stateName,stateCode}=req.body;
    if(stateName===isState.stateName){
      return ApiError.error(next,"Name is same",409);
    }
    const state=await stateModel.findByIdAndUpdate({ _id: stateId }, { stateName, stateCode }, { new: true, runValidators: true });
    ApiResponse.success(res, 'State updated successfully', state);
};
