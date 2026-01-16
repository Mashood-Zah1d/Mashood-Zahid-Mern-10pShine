import User from "../Model/User.Model.js";
import ApiError from "../Utils/ApiError.js";
import { asyncFunction } from "../Utils/AsyncFunction.js";
import jwt from 'jsonwebtoken';

export const verifyJwt = asyncFunction(async (req,res,next)=>{
   try {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","");
    console.log(token);
    
     if (!token) {
         throw new ApiError(401,"Unauthorized User");  
     }
     
    const decodeToken= jwt.verify(token,process.env.ACCESS_TOKEN_SECRET_KEY)
    
    const user = await User.findById(decodeToken._id).select("-password -refreshToken");
     
    if (!user) {
     throw new ApiError(400,"User Not Found");
    }
 
    req.user = user;
 
    next();
   } catch (error) {
    throw new ApiError(500,error.message);
   }
})