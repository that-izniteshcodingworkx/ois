import express from "express"
import { addState,getStates,DeleteState,updateState } from "../controllers/stateController.js";

const stateRoute=express.Router();

stateRoute.post("/addstate",addState);
stateRoute.patch("/updatestate/:stateId",updateState);
stateRoute.get("/getstate",getStates);
stateRoute.delete("/deletestate/:stateId",DeleteState)

export default stateRoute;
