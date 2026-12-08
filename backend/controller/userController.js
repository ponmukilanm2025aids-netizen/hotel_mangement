
const User=require("../models/user");
const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");
const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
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
const uploadprofile=async(req,res)=>{
    try{
        if(!req.file){
            res.status(404).json({
                success:false,
                message:"upload a profile picture"
            })
        }
        const fileextension=req.file.mimetype.split("/")[1]
        const filename=`profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileextension}`
        const command=new PutObjectCommand({
            Bucket:process.env.AWS_S3_BUCKET_NAME,
            Key:filename,
            Body:req.file.buffer,
            ContentType:req.file.mimetype
        });

        await s3.send(command)
        const updatedUser= await User.findByIdAndUpdate(
            req.user.id,
            {
                 profilePhotoKey:filename
            },{
                new:true
            }
        );
        if(!updatedUser){
           return res.status(404).json({
                success:false,
                message:"user is not found"
            })
        };
        return res.status(200).json({
            success:true,
            message:"profile photo updated successfully"
        })
    }catch(error){
        next(error)
    }
}
const getprofilephoto=async(req,res)=>{
    try{
        const user=await User.findById(req.user.id);
        if(!user){
           return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }
     if(!user.profilePhotoKey){
         return res.status(404).json({
            success:false,
            message:"profile photo not founded"
         });
     }
     const command = new GetObjectCommand({
        Bucket:process.env.AWS_S3_BUCKET_NAME,
        Key:user.profilePhotoKey
     });
     const imageUrl=await getSignedUrl(s3,command,{
        expiresIn:3600
     })
     return res.status(200).json({
        success:true,
        message:"profile photo retrived successfully",
        imageUrl
     })
    }catch(error){
        console.error("Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
    }
}

module.exports={getusers,getuserbyid,updateuser,uploadprofile,getprofilephoto}
