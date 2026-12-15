import user from "../models/user.model.js"
import cloudinary from "../lib/cloudnary.js";
import { io } from "../lib/socket.js";
import { getReceiverSocketId } from "../lib/socket.js";

import message from "../models/message.model.js";
export const getUserForSideBar = async(req,res)=>{
  try {
    const logginID = req.User._id;
    const filteredUserID = await user.find({_id:{$ne:logginID}}).select("-password");

    res.status(200).json(filteredUserID)



  } catch (error) {
    console.log("message section got some issue" , error.message)
    res.status(400).json({
      message:"server error"
    })

  }

}
export const getMessages = async(req,res)=>{
  try {
    const{id:UsertoChatID} = req.params
    const senderID = req.User._id

    const messages = await message.find({
      $or:[{ senderID:senderID ,reciverID:UsertoChatID},
        {senderID:UsertoChatID , reciverID:senderID}
      ]
    }

    )
    res.status(200).json(messages)

  } catch (error) {
    console.log("getMessages error:", error);
    return res.status(500).json({message:"failed to load messages"})
  }

}
export const sendMessage = async (req,res) => {
  try {
    const{text , image} = req.body
    const{id:reciverID} = req.params
    const senderID = req.User._id

    let imageUrl;

    if(image){
      const uploadRespones = await cloudinary.uploader.upload(image);
      imageUrl = uploadRespones.secure_url
    }
    const newMessage = new message({
      senderID,
      reciverID,
      text ,
      image:imageUrl

    } )
    await newMessage.save();
    res.status(201).json(newMessage)
    const receiverSocketId = getReceiverSocketId(reciverID);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

  } catch (error) {
    res.status(500).json({message:"message loading issue"})

  }

}