import express from "express"
import {addCity,getCities,getCityByStateId,updateCity,deleteCity} from "../controllers/cityController.js"
import validateRequest from "../middlewares/validateRequest.js";
import citySchemas from "../validation/citySchemas.js";

const cityRoute=express.Router();

cityRoute.get("/getcity",validateRequest(citySchemas.getCities),getCities);
cityRoute.post("/addcity/",validateRequest(citySchemas.addCity),addCity);
cityRoute.get("/citybystateid/:stateId",validateRequest(citySchemas.getCityByStateId),getCityByStateId);
cityRoute.patch("/updatecity/:cityId",validateRequest(citySchemas.updateCity),updateCity);
cityRoute.delete("/deletecity/:cityId",validateRequest(citySchemas.deleteCity),deleteCity);

export default cityRoute;