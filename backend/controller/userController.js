const User=require("../models/user");
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const registerUser=async(req,res)=>{
    try{
        const{name,email,password,number}=req.body
        // if(!name||!email||!password||!number){
        //     return res.status(400).json({
        //         success:false,
        //         message:"all inputs are required"
        //     })


        const exisitinguser=await User.findOne({email})
        if(exisitinguser){
            return res.status(400).json({
                success:false,
                message:"email already exists",
                data:email
            })

        }
        const hashedpassword=await bcrypt.hash(password,10)
        const data=new User({
            name,
            email,
            password:hashedpassword,
            number
        })
        await data.save()
        res.status(200).json({
            success:true,
            message:"data stored",
            data: data
        })
    }catch(error){
        if(error.message==="ValidationError"){
             return res.status(400).json({
                success:false,
                message:"validation error"
            })}
        if(error.code===11000){
           return  res.status(490).json({
                succes:false,
                message:"email already exisits"
            })
        }

       res.status(500).json({
        success:false,
        message:"Registration failed",
        data:error
       })
    }


}
const loginUser=async(req,res)=>{
    try{
    const{email,password}=req.body;
    const user=await User.findOne({email})
    if(!user){
        return res.status(400).json({
        success:false,
        message:"user does not exists"
        })

    }const validpassword=await bcrypt.compare(
        password,user.password
    )
    if(!validpassword){
        return res.status(400).json({
            success:false,
            message:"password is not matched"
        })
    }
    const token= jwt.sign({
        id:user._id,
        role:"user"
    },
       process.env.JWT_SECRET,{
        expiresIn:"1d"
       })
    res.status(200).json({
        success:true,
        message:"login successfull",
        token:token,
        user:{
           id:user._id,
           name:user.name,
           email:user.email,
           number:user.number
        }
    })
}catch(error){
    res.status(500).json({
        success:false,
        message:error
    })

}}
const getusers=async(req,res)=>{
    try{
        const user=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:user
        })

    }catch(error){
        res.status(500).json({
            succes:false,
            message:error.message
        })
    }
}


module.exports={registerUser,loginUser,getusers};
