import express from "express" 
import {  dashboard, deleteUserController, getMovieBookingController, getMovieController, getUsersController} from "./admin.controller.js"
import { validateUser } from "../auth/auth.middleware.js"




 export const adminRouter = express.Router()

 adminRouter.get("/movies",validateUser(true),getMovieController)
 adminRouter.get("/booking",validateUser(true),getMovieBookingController)
 adminRouter.get("/users",validateUser(true), getUsersController)
 adminRouter.get("/dashboard",validateUser(true),dashboard);
 adminRouter.delete("/users/delete/:id",validateUser(true),deleteUserController)