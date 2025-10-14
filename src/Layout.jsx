import React from "react";
import { Link ,Outlet } from "react-router-dom";
import pic5 from './assets/flght.jpg'


function Layout() {
    return (
        <>
         <header>
                <div className=" w-full h-100px">
                <img src={pic5} alt="" className="" />
                </div>
                <ul>
                    <li><Link to="/"> Home</Link></li>
                    <li><Link to="/about"> About</Link></li>
                    <li><Link to="/contact"> Contact</Link></li>
                    <li><Link to="/services"> Services</Link></li>
                </ul>
            </header>

            <Outlet/>
            {/* components will render here */}

           <h1>
            Footer Section
           </h1>

        </>
    );
}
export default Layout;