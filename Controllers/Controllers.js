const {TodoModel}=require("../Models/Models.js")
//get 
 const getAllTodos=async(req, res) => {
// try{
// const todosData=await TodoModel.find();
// res.status(200).json({message:"Todos",data:todosData})
// }
// catch(error){
// console.log(error.message)
// res.status(400).json({message:"Unava Information"})
// }
 }
 //Post 
const PostAllTods=async(req,res)=>{
try {
    const{title,body}=req.body
    const newTodo=new TodoModel({title:title,body:body});
    const result=await newTodo.save();
    res.status(200).json({Message:"Inserted Successfully",data:result})
} catch (error) {
    res.status(400).json({message:"Unavavilabel"})
}
}
// Update using the id
const UpdateAllTodo= async(req,res)=>{
    try {
      const id=req.params.id
const {title,body}=req.body
const todoUpdate=await TodoModel.findByIdAndUpdate(id,{title:title,body:body,new:true});
res.status(200).json({message:"Updated Successfully",data:todoUpdate})  
    } catch (error) {
     console.log(error)
         res.status(400).json({message:"Unavavilabel"})  
    }

}

//Patch
const PatchAllTodos=(req, res) => {
res.send("Patch all Todoas");
}

module.exports={getAllTodos,PostAllTods,PatchAllTodos,UpdateAllTodo}
