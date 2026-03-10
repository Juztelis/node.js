const message = require("./modules/message.js")
console.log(message)


const express = require("express");
const app = express();

app.use(express.json());

app.get("/cbb", (request, response)=>{
    response.send("tuoj baigsis")
})

app.listen(5000, () =>{
    console.log("backshots is in port 5000")
})
