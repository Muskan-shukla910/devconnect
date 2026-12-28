const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const { User } = require("./models/user");
const app = express();
const { connectDb } = require("../src/config/database");
const {validateSignupData}=require("./utils/validate");
const bcrypt = require("bcrypt");
// middleware for read json 
app.use(express.json());
app.post("/signup", async (req, res) => {
    const {firstName,lastName,email,password}=req.body;
    console.log("Helper received:", JSON.stringify(email), typeof email);

    console.log(req.body);
    try {
        // validate user
         validateSignupData(req); 
     // creating new instance of User in User model
      // hash password
      const hashedPassword=await bcrypt.hash(password,10);
      console.log(hashedPassword);
    const user = new User({
        firstName:firstName,
        lastName:lastName,
        email:email,
        password:hashedPassword,
    });
        // when i save this new document was collected into the user collection devconect db
        await user.save();
        res.send("User created sucessfullly",user);
    } catch (error) {
        res.status(500).send("Error : " + error.message);
    }
});

app.post("/login",async(req,res)=>{
 const {email,password}=req.body;
    try {
    // find user 
    const user=await User.findOne({email:email});
    // compare password
    const confirmPassword=await bcrypt.compare(password,user.password);
    if(confirmPassword){
        res.status(200).send("login sucessfull !!!");
    }
    else{
        res.status(401).send("Invalid credentials")
    }
    } catch (error) {
        res.status(500).send("Error : "+error.message);
    }
    

});
app.get("/user", async (req, res) => {
    const email = req.body.email;
    try {
        const users = await User.findOne({ email: email });
        res.status(200).send(users);
    } catch (error) {
        console.log(error.message, error);
    }
});
// Feed API - Get/Feed get all user from the database
app.get("/feed", async (req, res) => {

    const userId = req.body.userId;
    try {
        const users = await User.findById({ _id: userId });
        // fetch all documents from colllection 
        // const users = await User.find({});
        res.status(200).send(users);
        console.log(users);
    }
    catch (err) {
        res.status(500).send(err.message);
    }
});
app.delete("/user", async (req, res) => {
    const userID = req.body.userId;
    try {
        const user = await User.findByIdAndDelete(userID);
        // const user=await findOneAndDelete({ _id: userID});
        console.log(user);
        res.send(user);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.patch("/user", async (req, res) => {
    const userId = req.body.userId;
    const data = req.body;
    try {
        const ALLOWED_UPDATES = ["userId","about", "profileURL", "firstName", "skills","password"];
        const isUpdateAllowed =Object.keys(data).every((k) => {
            return ALLOWED_UPDATES.includes(k)
        });
        if (!isUpdateAllowed) {
            throw new Error("update not allowed");
        }
        if (data?.skills.length > 10) {
            throw new Error("skills cannot be more than three");
        }
        const updatedDocument = await User.findByIdAndUpdate(userId, data,
            {
                returnDocument: "after",
                runValidators: true
            },
        );
        // console.log(updatedDocument);..
        if(!updatedDocument){
            res.send("User not found !!");
        }
        res.send(updatedDocument);
    } catch (error) {
        console.log(error);
        res.status(400).send(error.message);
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
        console.error("Database cannot be connected !! ", err.message);
    });




