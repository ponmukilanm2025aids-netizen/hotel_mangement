import {useState} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../componenets/formschema/api";
import {jwtDecode} from "jwt-decode"
function Login(){
    //const[email,setEmail]= useState("");
    //const [password,setPassword]= useState("");
    const location=useLocation();
    const navigate=useNavigate();
    const[logindata,setLogindata]=useState({
        email:"",
        password:""
    })
    function handleChange(e){
        e.preventDefault();
        setLogindata({...logindata,[e.target.name]:e.target.value})

    }
    const handleSubmit=async(Event)=>{
        Event.preventDefault();
        try{
      const response=await API.post("/api/auth/login",logindata)
      if(response.data.success===true){
         localStorage.setItem("token",response.data.token)
         const decode=jwtDecode(response.data.token)
         if(decode.role === "admin"){
        alert("login succes")
        navigate("/adminlayout/admindashboard",{state:response.data.user})}
         else{
                    alert("login succes")
        navigate("/home",{state:response.data.user})
      }
    }
    }catch(error){
           console.log(error.response.data)
      }

    }
    return(
        <div className="min-h-screen flex items-center justify-center bg-pink-300">

        <form onSubmit={handleSubmit}>
          <div className="bg-orange-400 rounded-xl  w-full shadow-lg p-6">
            <h1 className="text-center font-bold text-xl mb-3 ">StayEase</h1>
            <h2 className="text-center text-sm mb-3">Welcome Back!</h2>
            <p className="text-center text-sm mb-3">Login to your account</p>
        <label className="block text-center font-semibold mb-2">Email Address </label>
        <input type="email" required placeholder="Enter Your Email" name="email"onChange={handleChange} className="block border px-5 py-1 rounded-lg mb-3" />
        <label className="block text-center font-semibold mb-2 ">Password </label>
        <input type ="password" required placeholder="Enter Your Password" name="password" onChange={handleChange} className="border border-gray-700 rounded-lg px-5 py-1 mb-5"/>
        <button className="block w-full border rounded-lg bg-lime-500">Submit</button>
        </div>

        </form>
        </div>

    )
}
export default Login
