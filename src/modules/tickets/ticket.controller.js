import { status } from "init";
import { bookTicketService, cancelTickeService, createRazorpayOrder, getMovieBooking } from "./ticket.service.js";

export const bookTicketController = async (req, res) => {
    const data = {
        ...req.body,
        showDate: new Date(req.body.showDate)
    };
    const ticket = await bookTicketService(data);
    res.json({
        status: "OK",
        messsage: "Ticket Booked Succesfully",
        ticket: ticket
    })

}

export const cancelTicketController = async (req, res) => {
    const ticket = await cancelTickeService(req.params.id)
    res.json({
          status: "OK",
        messsage: "Ticket Cancelled Succesfully",
        tickets: ticket
    })
}

export const getMovieBookingController = async(req,res)=>{
    const tickets = await getMovieBooking(req.body.userId);

    res.json({
        status: "OK",
        tickets: tickets
    })
}
export const createRazorpayOrderController = async(req,res)=>{
    const res = await createRazorpayOrder({ ...req.body,
        showDate: new Date(req.body.showDate)})

        res.json({
        status: "OK",
        messsage: "Ticket Booked Succesfully",
        ticket: ticket
    })
}