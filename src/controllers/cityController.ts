import {type Request,type Response} from "express";
import cityModel from "../models/cityModel.js";
import ApiResponse from "../utils/ApiResponse.js";
import type cityInterface from "../interface/cityInterface.js";

const addCity = async (req: Request, res: Response) => {
    const {cityName,stateId}:cityInterface=req.body;
    const city=await cityModel.insertOne({cityName,stateId});
    res.status(200).json(new ApiResponse("City added succesfuly",city));
}

const getCities = async (req: Request, res: Response) => {
    const cityList=await cityModel.find({});
    if(cityList.length==0){
        res.status(200).json(new ApiResponse("CityList is empty",null));
        return;  }
   
    res.status(200).json(new ApiResponse("Cities retrieved successfully",cityList));
    }

const addCityByStateId = async (req: Request, res: Response) => {
    const stateId:=req.params.stateId;
    const {cityName}:cityInterface=req.body;
    const city=await cityModel.insertOne({cityName,stateId});
    res.status(200).json(new ApiResponse("City added succesfuly",city));
}