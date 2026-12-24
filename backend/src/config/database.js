// 
const mongoose=require("mongoose");
const connectDb=async ()=>{
    await mongoose.connect("mongodb+srv://Shukla:shukla123@cluster0.vpkizal.mongodb.net/devconnect");
}
module.exports={connectDb};