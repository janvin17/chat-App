import JWT from "jsonwebtoken"

export const generateToken = (userID , res) => {
  const Token = JWT.sign({userID} , process.env.JWT_token, {expiresIn:"7d"});

  res.cookie("JWT" , Token ,{
    maxAge:7*24*60*60*1000,
    httpOnly:true,
    sameSite:"strict",
    secure:process.env.Node_ENV !== "development",
  });
  return Token;

};