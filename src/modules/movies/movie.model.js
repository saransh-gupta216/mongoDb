import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        required:true
    },
    publishDate:{
        type:Date,
        required:true
    },
    noOfTickets:{
        type:Number,
        required:true
    },
    thumbnail:{
        type:String,
        required:true
    },
    timings:{
        type:Array,
        requried:false,
        default:["10AM","12PM","3PM"]
    }
    
},{
    timestamps:true,
})

export const Movies = mongoose.model("movies",movieSchema)