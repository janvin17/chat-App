import { generateToken } from "../lib/util.js"
import user from "../models/user.model.js"
import bcrypt from "bcryptjs"
import cloudinary from "../lib/cloudnary.js"


export const signup = async (req ,res)=>{          // signup
  const {fullName , email ,password} = req.body
  try {
     if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
     }
    if(password.length < 6){
      return res.status(400).json({message : "password should have atleast 6 latters"})
    }
    const User = await user.findOne({email})
    if(User) return res.status(400).json({message : "email already exists"});

      const salt = await bcrypt.genSalt(10)
      const hashpassword = await bcrypt.hash(password , salt)

      const newuser = new user({
        fullName,
        email,
        password:hashpassword,

      })

      if(newuser){
        generateToken(newuser._id , res)
        await newuser.save();

        res.status(201).json({
          _id:newuser._id,
          fullName:newuser.fullName,
          email:newuser.email,
          profile_pic:newuser.profile_pic,
           });

      }else{
        return res.status(400).json({message:"invalid userData"})
      }


  } catch (error) {

    console.log("error in signup controller" , error.message)

  }
}
export const login = async (req, res) => { // login
  const { email, password } = req.body || {};

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "Invalid login data" });
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/\S+@\S+\.\S+/.test(trimmedEmail)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const User = await user.findOne({ email: trimmedEmail });

    if (!User) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPassWordCorrect = await bcrypt.compare(password, User.password);

    if (!isPassWordCorrect) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    generateToken(User._id, res);

    return res.status(200).json({
      _id: User._id,
      fullName: User.fullName,
      email: User.email,
      profile_pic: User.profile_pic,
    });
  } catch (error) {
    console.log("invalid login", error.message);
    return res.status(500).json({ message: "server issue" });
  }
};
export const logout = (req ,res)=>{                 /// logout
  try {
    res.cookie("JWT" , "", { maxAge:0})
    res.status(200).json({message:"loggout done"})

  } catch (error) {
    console.log("error in loggout ")
    res.status(500).json({message:"failed to loggout try again"})


  }

}
export const updateProfile = async(req,res)=>{          /// update profile
  try{
    const {profile_pic} = req.body

    const userid = req.User._id;

    if(!profile_pic){
      return res.status(400).json({message:"required profile picture"})
    }
    const uploadRespones = await cloudinary.uploader.upload(profile_pic);
    const updatedRespone = await user.findByIdAndUpdate(userid ,{profile_pic:uploadRespones.secure_url} ,{new:true})

    res.status(200).json(updatedRespone)

  }
  catch(error){
    console.log("updateProfile error:", error);
    res.status(500).json({message:"internal server error"})

  }
}
export const checkAuth = (req,res)=>{                 /// check all data
  try {
     return res.status(200).json(req.User)

  } catch (error) {
    return res.status(400).json({message:"server issue"})

  }

}