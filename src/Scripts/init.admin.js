import { User } from "../modules/auth/auth.model.js";
import bcrypt from "bcrypt"
export const CreateAdmin = async()=>{
     try {

         const existingAdmin = await User.findOne({
            email: "admin@gmail.com"
        });
        if(!existingAdmin){
            const password =  "12345678"
            const encryptedPassword = await bcrypt.hash(password,10);
            User
            .insertOne({name : "Saransh", email: "admin@gmail.com", password : encryptedPassword, role: "admin"})
        console.log("Admin created");
        
        }
        else{
            console.log("Admin Exists, Skipping Create admin");
            
        }
     }
     catch(e){
        console.log(e);
        
     }

}