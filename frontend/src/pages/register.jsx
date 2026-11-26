import { useNavigate } from "react-router-dom";
import { registerschema } from "../componenets/formschema/registerschema";
import{ useForm } from "react-hook-form";
import{zodResolver} from "@hookform/resolvers/zod";
function Register(){
    const navigate=useNavigate();
    const{register,handleSubmit,formState:{errors}}=useForm({
        resolver:zodResolver(registerschema)
    })
    function onSubmit1(data){
        console.log(data)
        alert("register succes")
        navigate("/")
    }
    return(
        <div className="flex justify-center align-center">



        <form onSubmit={handleSubmit(onSubmit1)}>
            <div >Register Your Account!</div>
         <br/>
        <br/>
        <label>Enter your name: </label>
        <input type="name" required placeholder="Enter Your name" name="name"{...register("name")}  />
        <p>{errors.name?.message}
        </p>
        <br></br>
        <br></br>
        <label>Enter your email:</label>
        <input type="email" required placeholder="Enter Your email" name="name"{...register("email")}  />
        <p>{errors.email?.message}</p>
        <br/>
        <br/>
        <label>Enter your password: </label>
        <input type ="password" required placeholder="Enter Your Password" name="password" {...register("password")}/>
        <p>{errors.password?.message}</p>
        <br></br>
        <br></br>
        <label>Enter phone number:</label>
        <input type ="number" required placeholder="Enter Your number" name="number" {...register("number")}/>
        <p>{errors.number?.message}</p>
        <br></br>
        <button >Submit</button>

        </form>
        </div>
    )
}export default Register;
