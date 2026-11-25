import {useState} from "react";
function Login(){
    const[email,setEmail]= useState("");
    const [password,setPassword]= useState("");
    const handleSubmit=(Event)=>Event.preventDefault();
    console.log(email,password)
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
        <input type="email" required placeholder="Enter Your Email" value={email} onChange={(e)=>setEmail(e.target.value)}  />
        <br></br>
        <br></br>
        <label>Password </label>
        <input type ="password" required placeholder="Enter Your Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <br></br>
        <br></br>
        <button type="submit" onClick={()=>console.log(email,password)}>Submit</button>

        </form>
        </div>
       </div>
    )
}
export default Login
