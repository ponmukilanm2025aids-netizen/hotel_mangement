import { Link, Outlet } from "react-router-dom";

function Admin() {
    return (

        <div>
            <nav>
                <Link to={"/adminlayout/admindashboard"}>Dashboard</Link>
                <Link to={"/adminlayout/adminlogin"}>Login</Link>

            </nav>
            <Outlet/>
        </div>

     );
}

export default Admin;
