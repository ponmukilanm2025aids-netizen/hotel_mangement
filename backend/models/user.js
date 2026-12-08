const mongoose=require("mongoose")
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        minlength:[3,"name must contain atleast 3 character"]
    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minlength:[8,"password must  atleast contain 8 character "]
    },
    number:{
        type:Number,
        required:true,
        unique:true,
        min:[10,"phone number must be 10 number"]
    },
    role:{
        type:String,
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})
module.exports=mongoose.model("User",userSchema);
