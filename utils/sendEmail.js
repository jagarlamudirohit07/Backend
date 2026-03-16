import nodemailer from "nodemailer";

const sendEmail = async(email,token)=>{

 const transporter = nodemailer.createTransport({
  service:"gmail",
  auth:{
   user:process.env.EMAIL,
   pass:process.env.EMAIL_PASS
  }
 });

 const verifyLink = `http://http://localhost:5173//api/auth/verify/${token}`;

 await transporter.sendMail({
  from:process.env.EMAIL,
  to:email,
  subject:"Verify Email",
  html:`Click here ${verifyLink}`
 });

}

export default sendEmail;