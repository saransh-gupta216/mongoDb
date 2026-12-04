import mongoose, { Types } from "mongoose";
import { Tickets } from "./ticket.model.js";
import { Movies } from "../movies/movie.model.js";
import Razorpay from "razorpay";


var instance = new Razorpay({
  key_id: 'rzp_test_U6h0mxNYDnlHBI',
  key_secret: '7CtkBn1UvNL5wp394fz0cNdg',
});
export const bookTicketService = async (data) => {
    const no_of_tickets = parseInt(data.no_of_tickets)
    console.log(no_of_tickets);
    const doc = await Tickets.insertOne({
        ...data,
        movieId: new Types.ObjectId(data.movieId),
        no_of_tickets: no_of_tickets,
        userId: new Types.ObjectId(data.userId)
    });

    await Movies.updateOne(
        { _id: new Types.ObjectId(data.movieId) },
        {
            $inc: {
                no_of_tickets: -no_of_tickets
            }
        }
    );
    await Movies.populate(doc, "movieId")
    return doc;
}


export const cancelTickeService = async (id) => {
    const doc = await mongoose.connection.db.collection("tickets").findOneAndDelete({
        _id: new mongoose.Types.ObjectId(id)
    });

    await Movies.updateOne(
        { _id: new Types.ObjectId(doc.movieId) },
        {
            $inc: {
                no_of_tickets: parseInt(doc.no_of_tickets)
            }
        }
    );

    return doc;
}

export const getMovieBooking = async (userId) => {
    console.log(userId);

    const tickets = await Tickets
        .find({ userId: new Types.ObjectId(userId) }).populate("movieId")

    return tickets;
}


export const createRazorpayOrder = async (data) => {
    const no_of_tickets = parseInt(data.no_of_tickets)
    const doc = await Tickets.insertOne({
        ...data,
        movieId: new Types.ObjectId(data.movieId),
        no_of_tickets: no_of_tickets,
        userId: new Types.ObjectId(data.userId)
    });

   const razorpayOrder = await instance.orders.create({
      "amount": 50000,
        "currency": "INR",
        "receipt": "receipt#1",
        "partial_payment": false,
        "notes": {
            "key1": "value3",
            "key2": "value2"
        }
   })
  await doc.updateOne({
    razorpayOrderId:razorpayOrder.id
   })
    await Movies.populate(doc, "movieId")
    return {...doc.toJSON(),razorpayOrder};
}