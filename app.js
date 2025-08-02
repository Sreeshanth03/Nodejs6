const express=require('express');
const app=express();
const RouterTodo=require("./Router/Router.js")
// Database connect
const {ConnectDB1}=require("./config/db.js")
//Calling
ConnectDB1();
//middlewares
app.use(express.json());
app.use(express.urlencoded())
//api's
app.use("/apiTodo",RouterTodo)

//Normal Server to test
// app.get("/nani",(req,res)=>{
//     res.send("The server is Tested")
// })
//Port
const Port=3000
app.listen(Port,()=>{
    console.log("The server is connected ")
})