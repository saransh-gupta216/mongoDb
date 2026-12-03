import express from "express"
import { getUsersController, loginController, registerController } from "./auth.controller.js";
import { validateUser } from "./auth.middleware.js";
export const authRouter= express.Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.get("/",validateUser, getUsersController)