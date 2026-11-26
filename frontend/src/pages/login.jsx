import {useState} from "react";
import { useNavigate } from "react-router-dom";
function Login(){
    //const[email,setEmail]= useState("");
    //const [password,setPassword]= useState("");
    const navigate=useNavigate();
    const[formdata,setFormdata]=useState({
        email:"",
        password:""
    })
    function handleChange(e){
        e.preventDefault();
        setFormdata({...formdata,[e.target.name]:e.target.value})

    }
    const handleSubmit=(Event)=>{
        Event.preventDefault();
        console.log("login",formdata)
        alert("login succesfully")
        navigate("/dashboard",{state:formdata})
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
