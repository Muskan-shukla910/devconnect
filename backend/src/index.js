const express = require("express");
const app = express();
const  {isAuthrized,userAuth}= require("../middleware/auth");
app.get("/admin/getAllData",isAuthrized);
app.get("/admin/getUserDetailes",isAuthrized);

app.get("/user",userAuth);
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`);
});

