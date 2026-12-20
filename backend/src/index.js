console.log("Hello");
// when you write npm i somethin(packege name) then node package manager it dowload that packege and put it iside your node_modules folder so that you can use it whenever you wish to.
// and node js added in our package.json as an depency
// what is dependencies?
// any package which your project dependent on 
// all the dependencies installed in npm 
// there might have quesation we only installed express then how are difrent files downloaded.
// so our project dependies is express simillary express has its own depencies.
// what is differce between package.json and  package.lock.json???

const express=require("express");
// express js application 
const app=express();
// how to handling request
app.use((req,res)=>{
    res.send("Hello from the server");
});
const PORT=3000;
app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`);
});
