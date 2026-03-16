import {registerUser,loginUser} from "../Services/authService.js";
import { generateToken } from "../utils/token.js";


export const signup = async(req,res)=>{

 try{

 const user = await registerUser(req.body);

 res.json({
  id:user._id,
  name:user.name,
  email:user.email,
  token:generateToken(user._id)
 });

 }catch(error){
  res.status(400).json({message:error.message});
 }

}

export const login = async(req,res)=>{

 try{

 const user = await loginUser(req.body);

 res.json({
  id:user._id,
  name:user.name,
  email:user.email,
  token:generateToken(user._id)
 });

 }catch(error){
  res.status(400).json({message:error.message});
 }

}