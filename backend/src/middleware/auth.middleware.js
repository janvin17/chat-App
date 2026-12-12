import JWT from "jsonwebtoken";
import user from "../models/user.model.js";


 export const protectedRoute = async (req,res,next) => {

try{


  const token = req.cookies.JWT;

  if(!token){
    return res.status(401).json({message:"token not found"})
  }
  const decoded = JWT.verify(token ,process.env.JWT_token);

  if(!decoded){
    return res.status(401).json({message:"failed to decode the token"})
  }
  const User = await user.findById(decoded.userID).select("-password")

  if(!User){
    return res.status(404).json({message:"user not found"})
  }
  req.User = User;


  next();
}

catch(error){
  return res.status(400).json({message:"found an error in middleware"});
}
}
