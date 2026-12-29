import {type Response,type Request} from "express";
import stateModel from "../models/stateModel.js";
import ApiResponse from "../utils/ApiResponse.js";
import type stateInterface from "../interface/stateInterface.js";

export const getStates = async (req: Request, res: Response) => {
    const stateList=await stateModel.find({});
    if(stateList.length==0){
        res.status(200).json(new ApiResponse("StateList is empty",null));
        return;
    }
    res.status(200).json(new ApiResponse("StateList is empty",stateList));
}

export const addState = async (req: Request, res: Response) => {
    
      const {name,stateCode}:stateInterface=req.body;
      const state=await stateModel.insertOne({name,stateCode});

      res.status(200).json(new ApiResponse("State added succesfuly",state));
}

export const DeleteState = async (req: Request, res: Response) => {
    const stateId=req.params.stateId;
    const state=await stateModel.findByIdAndDelete(stateId);
    res.status(200).json(new ApiResponse("State deleted successfully",state));
}

const updateState = async (req: Request, res: Response) => {
    const stateId=req.params.stateId;
    const {name,stateCode}:stateInterface=req.body;
    const state=await stateModel.findByIdAndUpdate({ _id: stateId }, { name, stateCode }, { new: true, runValidators: true });
    res.status(200).json(new ApiResponse("State updated successfully", state));
};
