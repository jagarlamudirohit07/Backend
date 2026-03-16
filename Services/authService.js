import User from "../Models/userModel.js";
import { comparePassword, hashPassword } from "../utils/hashPassword.js";
// import {hashPassword,comparePassword} from "../utiles/hashPassword.js";

export const registerUser = async(data)=>{

 const {name,email,password} = data;

 const exist = await User.findOne({email});

 if(exist) throw new Error("User already exists");

 const hashed = await hashPassword(password);

 const user = await User.create({
  name,
  email,
  password:hashed
 });

 return user;
}

export const loginUser = async(data)=>{

 const {email,password} = data;

 const user = await User.findOne({email});

 if(!user) throw new Error("User not found");

 const match = await comparePassword(password,user.password);

 if(!match) throw new Error("Invalid password");

 return user;
}


