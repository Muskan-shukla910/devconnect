const jwt = require("jsonwebtoken");
const {User}=require("../models/user");
const userAuth=async(req,res,next)=>{
   try {
     // read the token from the cookies
     const {token}=req.cookies;
     if(!token){
        throw Error("token is not valid !!!");
     }
     // validate the token
     const decodedObj=jwt.verify(token,"DevConnect@Om");
     const {_id}=decodedObj;
     // find user
     const user=await User.findById(_id);
     if(!user){
         throw Error("Invalid credentials");
     }
    //attached user to the req object so that any api can acess it.hume phir se user find na krna pade databse me
    req.loggedInUser=user;
     //next kro
    //move to the request handler(jo resonse bhejega)
     next();
   } catch (error) {
    console.log("Error :" +error.message);
    res.status(400).send("Error :" +error.message);
   }
}
module.exports={userAuth};