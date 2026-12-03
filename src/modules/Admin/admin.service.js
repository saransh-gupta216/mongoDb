import { Types } from "mongoose";
import { User } from "../auth/auth.model.js";
import { Movies } from "../movies/movie.model.js";
import { Tickets } from "../tickets/ticket.model.js";


export const getMovie = async () => {
    const movie = await Movies.find({});
    return movie;
}
export const getMovieBooking = async () => {
    const tickets = await Tickets
        .find({})
await Movies.populate(tickets,"movieId")
await User.populate(tickets,"userId")
    return tickets;
}

export const getUsers = async () => {
  const users = await User
  .find({
    role: {  $ne: "admin" }
  });
    return {users:users};
};
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
if(user.role=="admin"){
  return null;
}
await user.deleteOne()
    await Tickets.deleteMany({ userId: new Types.ObjectId(id) });

    return {
      message: "User and bookings deleted successfully"
    };
  } catch (error) {
    throw error;
  }
};


export const getDashboardStats = async () => {
  const totalUsers = await User.countDocuments();
  const totalMovies = await Movies.countDocuments();
  const totaltickets = await Tickets.countDocuments()

  return {
    totalUsers,
    totalMovies,
    totaltickets,
  };
};