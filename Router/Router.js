const express = require("express");
const router = express.Router();
const {getAllTodos,PostAllTods,PatchAllTodos,UpdateAllTodo}=require("../Controllers/Controllers.js")
router.get("/getTodo",getAllTodos);
router.post("/postTodo",PostAllTods);
router.patch("/patchTodo",PatchAllTodos );
router.put("/updateTodo/:id",UpdateAllTodo)
// router.delete("/delete",(req,res)=>{
//     console.log("Delete Todos")
// })
module.exports=router
