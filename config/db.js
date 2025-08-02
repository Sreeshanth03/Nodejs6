const mongoose=require('mongoose')
 async function ConnectDB1(){
    try{
  await mongoose.connect("mongodb://localhost:27017/",{dbName:"SimpleTodo"})
  console.log("Database connected Successfully")
    }
    catch(error){
        console.log(error.message)
    }
}
module.exports={ConnectDB1}
