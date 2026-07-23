import mongoose from "mongoose";


const loginHistorySchema = new mongoose.Schema({

 userId:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
 },


 device:String,


 ipAddress:String,


 location:String,


 loginTime:{
  type:Date,
  default:Date.now
 },


 status:{
  type:String,
  default:"Safe"
 }


});


export default mongoose.model(
"LoginHistory",
loginHistorySchema
);