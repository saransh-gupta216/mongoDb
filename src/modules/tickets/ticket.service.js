import mongoose, { Types } from "mongoose";
import { Tickets } from "./ticket.model.js";
import { Movies } from "../movies/movie.model.js";

export const bookTicketService = async (data) => {
    const no_of_tickets = parseInt(data.no_of_tickets)
    console.log(no_of_tickets);
    const doc = await Tickets.insertOne({
        ...data,
        movieId: new Types.ObjectId(data.movieId),
        no_of_tickets:no_of_tickets,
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
    await Movies.populate(doc,"movieId")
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

export const getMovieBooking = async(userId)=>{
    console.log(userId);
    
    const tickets = await Tickets
    .find({userId: new Types.ObjectId(userId)}).populate("movieId")

    return tickets;
}

