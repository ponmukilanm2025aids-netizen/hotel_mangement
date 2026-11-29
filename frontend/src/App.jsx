import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./pages/login"
import Home from "./pages/home"
import Register from "./pages/register"
import Booking from "./pages/booking"
import Confirmation from "./pages/confirmation"
import Hoteldetails from "./pages/hoteldetails"
import Mybooking from "./pages/mybooking"
import Payement from "./pages/payment"
import Profile from "./pages/profile"
function App(){
  return(
   <BrowserRouter>
   <Routes>
   <Route path="/" element={<Login/>}/>
   <Route path="/home" element={<Home/>}/>
   <Route path="/register" element={<Register/>}/>
   <Route path="/booking" element={<Booking/>}/>
   <Route path="/confirmation" element={<Confirmation/>}/>
   <Route path="/hoteldetails" element={<Hoteldetails/>}/>
   <Route path="/mybookings" element={<Mybooking/>}/>
   <Route path="/payment" element={<Payement/>}/>
   <Route path="/profile" element={<Profile/>}/>
   </Routes>
   </BrowserRouter>
  )}
export default App;
