export const validateCreateMovie=(req,res,next)=>{
    const {name, publishDate, rating,noOfTickets}=req.body
    
    if(name&&publishDate&&rating&&noOfTickets){
        next()
    }
    else{
        res.status(400).json({
            status:"ERROR",
            message:"All fields are required"
        })
    }
}