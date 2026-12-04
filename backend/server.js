const express = require("express")
const cors=require("cors")
const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const userRoutes=require("./routes/userRoutes")
const authroutes=require("./routes/authroutes")
const error=require("./middleware/errorhandlingmiddleware")
const app=express()
const allowedorigins=[
    "http://localhost:5173"
]
const corsOption={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            return callback(null,true)
        }else{
            callback(new Error("not allowed by cors"))
        }
    },
    methods:["GET","PUT","POST","DELETE","PATCH"],
    alllowedheaders:["Content-Type","Authorization"]
}
app.use(cors())
app.use(express.json())
app.use("/api/users",userRoutes)
app.use("/api/auth",authroutes)
app.use(error)

app.listen(5000,()=>{
    console.log("server is runnig in port 5000")

})
