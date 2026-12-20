console.log("Hello");
const express=require("express");
const app=express();  
// request handler

app.get(/.*fly$/,(req,res)=>{
    res.send({firstname:"Akshay Saini"});
})
app.get(/sb/,(req,res)=>{
    res.send({firstname:"Akshay Saini"});
});
app.get("/user/:userId/:name/:pass",(req,res)=>{
    console.log(req.params);
    res.send({firstname:"Akshay Saini"});
});


const PORT=3000;
app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`);
});

