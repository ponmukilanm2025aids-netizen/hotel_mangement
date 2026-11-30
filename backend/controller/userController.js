const User=require("../models/user");
const registerUser=async(req,res)=>{
    try{
        const{name,email,password,number}=req.body
        if(!name||!email||!password||!number){
            return res.status(400).json({
                success:false,
                message:"all inputs are required"
            })

        }
        const exisitinguser=await User.findOne({email})
        if(exisitinguser){
            return res.status(490).json({
                success:false,
                message:"email already exists",
                data:email
            })

        }
        const data=new User({
            name,
            email,
            password,
            number
        })
        await data.save()
        res.status(200).json({
            success:true,
            message:"data stored",
            data: data
        })
    }catch(error){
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

    }if(user.password!==password){
        return res.status(400).json({
            success:false,
            message:"password is not matched"
        })
    }
    res.status(200).json({
        success:true,
        message:"logi successfull",
        user:{
           id:user._id,
           name:user.name,
           email:user.email,
           password:user.password,
           number:user.number
        }
    })
}catch(error){
    res.status(500).json({
        success:false,
        message:error
    })

}

}
module.exports={registerUser,loginUser};
