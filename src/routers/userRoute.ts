import express from "express";
import { getUser,updateUser,deleteUser,singUp,Login } from "../controllers/userController.js";
import validateRequest from "../middlewares/validateRequest.js";
import userSchemas from "../validation/userSchemas.js";

const userRoute=express.Router();

userRoute.get("/getuser",validateRequest(userSchemas.getUsers),getUser);
userRoute.post("/singUp",validateRequest(userSchemas.signUp),singUp);
userRoute.patch("/updateuser/:userId",validateRequest(userSchemas.updateUser),updateUser);
userRoute.delete("/deleteuser/:userId",validateRequest(userSchemas.deleteUser),deleteUser);
userRoute.post("/login",validateRequest(userSchemas.login),Login);

export default userRoute;