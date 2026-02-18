import JWT from "jsonwebtoken";
import color from 'colors'
import userModel from "../models/userModels.js";

export const requireSignIn=async(req,res,next)=>{
  try {    
   
    const decode=await JWT.verify( req.headers.authorization,
      process.env.JWT_SECRET)
    req.user=decode; 
    next()
  } catch (error) {
    console.log(`Error ${error}`.bgMagenta.white)
    res.status(401).send({
        success: false,
        message: error,
      });
  }
}

export const isAdmin=async function(req,res,next){
  try {    
    const decode=await JWT.verify(req.headers.authorization,
      process.env.JWT_SECRET)
    req.user=decode; 
    console.log("user decode",decode)
    console.log("user data",req.user)
     const user=await userModel.findById(req.user._id)
     if(user.role !== 1){
      return res.status(401).send({success: false,message:"Unauthorized access"})
     }else{
      next()
     }

    // const decode=await JWT.verify(req.headers.token,process.env.JWT_SECRET)
    // next()
  } catch (error) {
    console.log(`Error ${error}`.bgMagenta.white)
    res.status(401).send({
        success: false,
        message: error,
      });
  }
}