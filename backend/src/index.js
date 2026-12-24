const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const {User}=require("./models/user");
const app = express();
const { connectDb } = require("../src/config/database");
app.post("/signup",async(req,res)=>{
     //creating new instance of User in User model
    const user1=new User({
        firstName:"Muskan",
        lastName:"Shukla",
        email:"shukla@gmail.com",
        password:"shukla@123",
    });
   try {
    // when i save this new document was collected into the user collection devconect db
    await user1.save();
    res.send("User created sucessfullly");
   } catch (error) {
    res.status(500).send("Error while saving the user"+error.message);
   }
});
connectDb()
    .then(() => {
        console.log("Database connection to be established");
        app.listen(7777, () => {
        console.log(`Server is running at 7777`);
    });
})
.catch((err) => {
        console.error("Database cannot be connected !! ");
});




