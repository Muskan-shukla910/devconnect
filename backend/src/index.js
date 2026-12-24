const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const {User}=require("./models/user");
const app = express();
const { connectDb } = require("../src/config/database");

// middleware for read json 
app.use(express.json());
app.post("/signup",async(req,res)=>{
    console.log(req.body);
    const {firstName,lastName,Password,email}=req.body;
    console.log(firstName);
    // creating new instance of User in User model
    const user=new User(req.body);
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




