import mongoose from "mongoose"
import { Movies } from "./movie.model.js";

export const createMovie = async (data) => {
    const movie = await Movies.insertOne(data)
    return movie;
}

export const getMovie = async () => {
    const movie = await Movies.find({});
    return movie;
}

export const updateMovie = async (id, data) => {
    const movie = await Movies.updateOne({
        _id: new mongoose.Types.ObjectId(id),
    }, {
        $set: {
            name: data.name
        },
        $inc:{
            no_of_tickets: -Number(data.no_of_tickets)
        }
    })

    return movie;
}

export const deleteMovie = async (id) => {
    const movie = await Movies.deleteOne({
        _id: new mongoose.Types.ObjectId(id)
    })
    return movie;
}


