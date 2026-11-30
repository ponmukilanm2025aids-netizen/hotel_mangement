import { data, useNavigate } from "react-router-dom";
import { registerschema } from "../componenets/formschema/registerschema";
import{ useForm } from "react-hook-form";
import{zodResolver} from "@hookform/resolvers/zod";
import API from "../componenets/formschema/api";
function Register(){
    const navigate=useNavigate();
    const{register,handleSubmit,formState:{errors}}=useForm({
        resolver:zodResolver(registerschema)
    })
    const onSubmit=async(data)=>{
        console.log(data)
        try{
        const response=await API.post("/api/users/register",data)
        if(response.data.success===true){
            alert("register succes")
            navigate("/")
        }else{
            console.log(response.data)
        }

    }catch(error){
          console.log(error.response.data)
    }
    }

    return(
           <div className="min-h-screen flex justify-center items-center px-3 bg-yellow-200">

        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="bg-blue-200 p-6 rounded-xl shadow-lg w-full">
            <h1 className="font-bold text-center mb-6 ">Register to your Account</h1>

        <label className="font-medium  block mb-2 ">Enter your name </label>
        <input type="name" required placeholder="Enter Your name" name="name"{...register("name")} className="w-full border border-gray-700 rounded-lg px-3 py-2 mb-2" />
        <p>{errors.name?.message}
        </p>
        <label className="font-semibold block mb-2">Enter your Email</label>
        <input type="email" required placeholder="Enter Your email" name="name"{...register("email")} className="w-full border border-gray-700 rounded-lg px-3 py-2 mb-2" />
        <p>{errors.email?.message}</p>

        <label className="font-semibold block mb-2">Enter your Password </label>
        <input type ="password" required placeholder="Enter Your Password" name="password" {...register("password")} className="w-full border border-gray-700 rounded-lg px-3 py-2 mb-2 "/>
        <p>{errors.password?.message}</p>
        <label className="font-semibold block mb-2">Enter Phone Number</label>
        <input type ="number" required placeholder="Enter Your number" name="number" {...register("number")} className="w-full border border-gray-700 rounded-lg px-3 py-2 mb-7"/>
        <p>{errors.number?.message}</p>
        <button className="font-semibold w-full border rounded-lg bg-red-200">Submit</button>
        </div>
        </form>

        </div>

    )
}export default Register;
