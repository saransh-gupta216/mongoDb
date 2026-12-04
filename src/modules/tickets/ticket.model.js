import mongoose, { Types } from "mongoose";

const ticketSchema =new  mongoose.Schema({
    name:{
        type: String,
        required:true,
    },
    email:{
        type:String,
        required:true
    },
    phone_number:{
        type:String,
        required:true
    },
    no_of_tickets:{
        type:Number,
        required:true
    },
    showDate:{
        type:Date,
        required:true
    },
    showTime:{
        type:String,
        required:true
    },
    movieId:{
        type:Types.ObjectId,
        ref:"movies",
        requried:true
    },
    userId:{
        type:Types.ObjectId,
        ref:"users",
        requried:true
    },
    status:{
        type:String,
        default:"pending",
        enum:["pending","booked"]
    },
    razorpayOrderId:{
        type:String,
        required:false,
    },
    selectedSeats: {
    type: Array,
    required: true
},
    
},{
    timestamps:true
})
export const Tickets = mongoose.model("tickets",ticketSchema)