import express from "express"
import {addCity,getCities,getCityByStateId,updateCity,deleteCity} from "../controllers/cityController.js"

const cityRoute=express.Router();

cityRoute.get("/getcity",getCities);
cityRoute.post("/addcity/",addCity);
cityRoute.get("/citybystateid/:stateId",getCityByStateId);
cityRoute.patch("/updatecity/:cityId",updateCity);
cityRoute.delete("/deletecity/:cityId",deleteCity);

export default cityRoute;