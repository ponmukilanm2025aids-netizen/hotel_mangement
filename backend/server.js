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
app.use(cors())
app.use(express.json())
app.use("/api/users",userRoutes)
app.use("/api/auth",authroutes)
app.use(error)

app.listen(5000,()=>{
    console.log("server is runnig in port 5000")

})
