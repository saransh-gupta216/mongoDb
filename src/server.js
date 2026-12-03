import connectDB from "./modules/utils/db_connect.js";
import {movieRouter} from "./modules/movies/movie.route.js"
import { actorRoute } from "./modules/actors/actor.route.js";
import express from "express"
import { movieCasteRouter } from "./modules/movieCast/movieCast.route.js";
import { ticketRouter } from "./modules/tickets/ticket.route.js";
import cors from "cors"
import { configDotenv } from "dotenv";
import { authRouter } from "./modules/auth/auth.route.js";
import { adminRouter } from "./modules/Admin/admin.route.js";
import { CreateAdmin } from "./Scripts/init.admin.js";
configDotenv()
const app = express()
app.use(express.json())
app.use(cors())

app.use("/movies",movieRouter)
app.use("/actors",actorRoute)
app.use("/moviecaste",movieCasteRouter)
app.use("/tickets", ticketRouter)
app.use("/auth",authRouter)
app.use("/admin",adminRouter)
console.log("Conencting");

await connectDB()
console.log("Connected");

app.listen(3000,()=>{
    console.log("Server up and listening to port 3000");
    
})

CreateAdmin()