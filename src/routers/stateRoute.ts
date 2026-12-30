import express from "express"
import { addState,getStates,DeleteState,updateState } from "../controllers/stateController.js";
import validateRequest from "../middlewares/validateRequest.js";
import stateSchemas from "../validation/stateSchemas.js";

const stateRoute=express.Router();

stateRoute.post("/addstate",validateRequest(stateSchemas.addState),addState);
stateRoute.patch("/updatestate/:stateId",validateRequest(stateSchemas.updateState),updateState);
stateRoute.get("/getstate",validateRequest(stateSchemas.getStates),getStates);
stateRoute.delete("/deletestate/:stateId",validateRequest(stateSchemas.deleteState),DeleteState)

export default stateRoute;
