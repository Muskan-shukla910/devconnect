const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const { User } = require("./models/user");
const app = express();
const { connectDb } = require("../src/config/database");

// middleware for read json 
app.use(express.json());
app.post("/signup", async (req, res) => {
    console.log(req.body);
    // creating new instance of User in User model
    const user = new User(req.body);
    try {
        // when i save this new document was collected into the user collection devconect db
        await user.save();
        res.send("User created sucessfullly");
    } catch (error) {
        res.status(500).send("Error while saving the user" + error.message);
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
        const beforeDocument = await User.findByIdAndUpdate(userId, data,
            {
                returnDocument: "after",
                runValidators: true
            },
        );
        console.log(beforeDocument);
        res.send(beforeDocument);
    } catch (error) {
        res.send("there is problem while updating", error.message);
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




