import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
   email: {
    type:String,
    required:true,
    unique:true
  },
   fullName: {
    type:String,
    required:true,

  },
   password: {
    type:String,
    required:true,
    minlength:6
  },
  profile_pic: {
    type:String,
    default:""

  },

},
{timestamps:true}


);
const user = mongoose.model("user" , userSchema);
export default user
