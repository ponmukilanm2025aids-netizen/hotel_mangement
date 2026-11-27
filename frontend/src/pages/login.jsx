import {useState} from "react";
import { useLocation, useNavigate } from "react-router-dom";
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
    const handleSubmit=(Event)=>{
        Event.preventDefault();
        const registerdata=location.state;
       if(registerdata.email===logindata.email&&registerdata.password===logindata.password){
         console.log("If works")
         navigate("/dashboard",{state:logindata})
       }else{
        console.log("Invalid")
       }
      }
    return(
        <div className="flex justify-center items-center">
        <div>
            <h1>StayEase</h1>
            <br></br>
            <h2>Welcome Back!</h2>
            <br></br>
            <p>Login to your account</p>
            <br></br>
        <form onSubmit={handleSubmit}>

        <label>Email Address </label>
        <input type="email" required placeholder="Enter Your Email" name="email"onChange={handleChange}  />
        <br></br>
        <br></br>
        <label>Password </label>
        <input type ="password" required placeholder="Enter Your Password" name="password" onChange={handleChange}/>
        <br></br>
        <br></br>
        <button >Submit</button>

        </form>
        </div>
       </div>
    )
}
export default Login
