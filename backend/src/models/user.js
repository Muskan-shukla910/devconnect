const mongoose=require("mongoose");

const UserShcema=new mongoose.Schema({
    firstName:{
        type:String,
    },
    lastName:{
        type:String,
    },
    gender:{
         type:String,
    },
    age:{
         type:Number,
    },
    email:{
         type:String,
    },
    password:{
        type:String,
    }
});
const User=mongoose.model("User",UserShcema);
module.exports={User};