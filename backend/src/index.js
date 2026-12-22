const express = require("express");
const app = express();

app.get("/getUserData",(req,res)=>{
    throw new Error ("xynxhhjshkd");
    res.send("User data send");
});
app.use((err,req,res,next)=>{
    console.log(err);
    if(err){
        res.status(500).send("we are using app.use middleware");
    }
    next();
})

// using try catch
app.get("/getUserData",(req,res)=>{
    try {
    throw new Error ("xynxhhjshkd");
    res.send("User data send");
    } catch (error) {
        // res.status(500).send("something went wrong");
    }
})
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`);
});

