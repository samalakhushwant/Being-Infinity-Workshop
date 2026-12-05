const express=require("express");
const app = express();
const port=process.env.PORT || 3000;
console.log("Heyy");
app.listen(port,function ()
{
    console.log("Server is Runnig on Port: https://localhost:"+port);
});