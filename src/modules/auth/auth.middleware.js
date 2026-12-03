import { status } from "init"
import jwt from "jsonwebtoken"
import { User } from "./auth.model.js";
import { Types } from "mongoose";
export const validateUser = (isAdminPath=false) =>async (req,res,next)=>{
    

    if(!req.headers["authorization"]){
        return res.status(401).json({
            status: "ERROR",
            message: "Token Not Found"
        })
    }
    const token = req.headers["authorization"].split (" ")[1];
    console.log(token);
    
    try{
        const result = jwt.verify(token, process.env.JWT_PRIVATE_KEY)
        console.log(result);
        
        if(!result){
            return res.status(401).json({
                status: "ERROR",
                message: "Invaild Token"
            })
        }
        if(isAdminPath){
            const user = await User.findById(new Types.ObjectId(result.userId))
            if(user.role!="admin"){
                return res.status(401).json({
                status: "ERROR",
                message: "Not Authorized"
            })
            }
        }
        if(req.body==null ||req.body==undefined){
            req.body={}
        }
        req.body["userId"]= result.userId
        next()
    }
    catch(error){
        return res.status(401).json({
            status: "ERROR",
            message: "Invaild Token",
            extraMessage: error.message
        })
    }
}