const User=require("../models/user");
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
const getuserbyid=async(req,res)=>{
    try{
    const user=await User.findById(req.user.id).select("-password")
    res.status(200).json({
        success:true,
        message:"data is fetched",
        data:user
    })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message

        })
    }
}

const updateuser=async(req,res,next)=>{
try{
    const {id,name,email,number}=req.body;

const update={}
 if(id===undefined){
    res.status(400).json({
      success:false,
      message:"user id is required"
    })
 }
 if(name!==undefined)update.name=name;
 if(email!==undefined)update.email=email;
 if(number!==undefined)update.number=number;
if(Object.keys(update).length===0){
      return res.status(400).json({
        success:false,
        message:"no valid fileds are required"
       })
}console.log(update)
const user=await User.findByIdAndUpdate(
 id,
 update,
 {
   new:true,
   runValidators:true
 }
).select("-password")
if(!user){
    res.status(404).json({
        success:false,
        message:"user not found"
    })
}
res.status(200).json({
    success:true,
    message:"updated successfully"
})
}catch(error){
    next(error)
}

}
module.exports={getusers,getuserbyid,updateuser}
