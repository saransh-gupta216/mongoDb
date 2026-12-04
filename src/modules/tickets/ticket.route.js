import express from "express"
import { validateBookTicket } from "./ticket.middleware.js";
import {validateUser} from "../../modules/auth/auth.middleware.js"
import { bookTicketController, cancelTicketController, createRazorpayOrderController, getMovieBookingController } from "./ticket.controller.js";
export const ticketRouter = express.Router();

ticketRouter.post("/", validateUser(false),validateBookTicket, bookTicketController)
ticketRouter.delete("/:id",cancelTicketController)
ticketRouter.get("/", validateUser(false), getMovieBookingController)
ticketRouter.post("/create-order",validateUser(false),validateBookTicket,createRazorpayOrderController)