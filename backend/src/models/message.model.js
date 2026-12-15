import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
senderID:{
    ref:"user",
    require:true,
    type:mongoose.Schema.Types.ObjectId
},
  reciverID:{
    ref:"user",
    require:true,
    type:mongoose.Schema.Types.ObjectId
},
  text:{
    type:String,
},
  image:{
    type:String ,
},
},
{timestamps:true})
const messages = mongoose.model("messages" , messageSchema)
export default messages;