import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../componenets/formschema/api";

function Home() {
    const location=useLocation();
    const[userdata,setUserdata]=useState("");
   // function displaydata(){
       // setUserdata(location.state);
       // console.log(userdata)
   // }
     const[check,setcheck]=useState(0)
     useEffect(()=>{
        setUserdata(location.state)
        console.log(userdata)
     },[check])
     const checkendpoint=async()=>{
        const response=await API.get("/api/get")
        console.log(response.data)

     }
    return (
        <>
         {/* <button onClick={()=>setcheck(check+1)}>BUtton</button> */}
         <button onClick={()=>checkendpoint()}>BUTTON</button>

        </>
     );
}

export default Home ;
