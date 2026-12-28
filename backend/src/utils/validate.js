const validator=require("validator");
const validateSignupData=async (req)=>{
    const {firstName,lastName,email,password}=req.body;
    console.log("validate user",req.body.firstName);
    // check is there name and lastname is empty
    if(!firstName || !lastName){
        throw new Error("Name is not valid");
    }
    else if(!validator.isEmail(email)){
        throw new Error("Invalid Email helper");
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("Invalid password");
    }
}
module.exports={validateSignupData};