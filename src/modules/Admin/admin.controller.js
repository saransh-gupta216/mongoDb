import {getMovie,getMovieBooking,getUsers, getDashboardStats, deleteUser} from "./admin.service.js"
export const getMovieController = async (req, res) => {
  const movies = await getMovie();

  res.json({
    status: "OK",
    message: "Movies fetched successfully",
    movies: movies
  });
};

export const getMovieBookingController = async(req,res)=>{
    const tickets = await getMovieBooking();

    res.json({
        status: "OK",
        tickets: tickets
    })
}

export const getUsersController = async (req, res) => {
    try {
        const users = await getUsers();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const dashboard = async (req, res) => {
  try {
    console.log("3666");
    
    const data = await getDashboardStats();
    console.log("data",data);
    
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteUserController = async (req, res) => {
  try {
    const result = await deleteUser(req, res);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
