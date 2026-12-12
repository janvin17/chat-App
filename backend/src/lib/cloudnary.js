import {v2 as cloudinary  } from "cloudinary";
import {config  } from "dotenv";

config();

cloudinary.config({
  cloud_name:process.env.CLOUDNARY_CLOUD_NAME,
  cloud_key:process.env.CLOUDNARY_API_KEY,
  cloud_secret:process.env.CLOUDNARY_API_SECRET,

})
export default cloudinary