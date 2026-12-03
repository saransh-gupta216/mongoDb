import mongoose, { Types } from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import {  User } from "./auth.model.js"
export const register = async(data)=>{
const result = await User.findOne({
    email:data.email
})
if(result)
 return null;


const encryptedPassword = await bcrypt.hash(data.password,10);
const newUser = await User.insertOne({
    ...data,
    name:data.firstName+" "+data.lastName,
    password: encryptedPassword
})
return newUser;
}

export const login = async(email,password)=>{
    const result =  (await User.findOne({email}))
    
    
    if(!result){
        return null
    }
    const isValidPassword =await bcrypt.compare(password,result.password)
    if(!isValidPassword){
        return null
    }
    const token = jwt.sign({userId:result._id},process.env.JWT_PRIVATE_KEY)
    delete result.password
    return {...result.toJSON(),token:token};
}

export const getUser =  async (userId) =>{
    const users = User
        .find({_id:new Types.ObjectId(userId)}).select("-password")
        

    return users;
};
