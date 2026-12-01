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
import Admin from "./pages/admin/adminlayout"
import Admindashboard from "./pages/admin/admindashboard"
import Adminlogin from "./pages/admin/adminlogin"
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
   <Route path="/adminlayout" element={<Admin/>}>
   <Route path="admindashboard" element={<Admindashboard/>}/>
   <Route path="adminlogin" element={<Adminlogin/>}/>
   </Route>

   </Routes>
   </BrowserRouter>
  )}
export default App;
