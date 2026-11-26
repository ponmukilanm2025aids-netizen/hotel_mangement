import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./pages/login"
import Project from "./pages/project"
import Task from "./pages/task"
import Dashboard from "./pages/dashboard"
import Register from "./pages/register"
function App(){
  return(
   <BrowserRouter>
   <Routes>
   <Route path="/" element={<Login/>}/>
   <Route path="/project" element={<Project/>}/>
   <Route path="/task" element={<Task/>}/>
   <Route path="/dashboard" element={<Dashboard/>}/>
   <Route path="/register" element={<Register/>}/>
   </Routes>
   </BrowserRouter>
  )}
export default App;
