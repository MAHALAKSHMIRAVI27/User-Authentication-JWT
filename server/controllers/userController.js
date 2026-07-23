import User from "../models/User.js";
import bcrypt from "bcryptjs";


export const changePassword = async (req,res)=>{

 try{

   const { currentPassword, newPassword } = req.body;


   const user = await User.findById(req.user.id);


   if(!user){
     return res.status(404).json({
       message:"User not found"
     });
   }


   const isMatch = await bcrypt.compare(
     currentPassword,
     user.password
   );


   if(!isMatch){

     return res.status(400).json({
       message:"Current password incorrect"
     });

   }


   user.password = await bcrypt.hash(
     newPassword,
     10
   );


   await user.save();


   res.json({
     message:"Password changed successfully"
   });


 }

 catch(error){

   console.log(error);

   res.status(500).json({
     message:"Server error"
   });

 }

};