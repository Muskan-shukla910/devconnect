console.log("Hello");
const express=require("express");
const app=express();  
// request handler

// app.use("/",(req,res)=>{
//     res.send("Hello from the server");
// });
app.get("/user",(req,res)=>{
    res.send("Hello");
});
app.post("/user",(req,res)=>{
    console.log("data saved");
    res.send("Data saved successfully !");
});
app.delete("/user",(req,res)=>{
    res.send("User deleted successfully ");
});

const PORT=3000;
app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`);
});

