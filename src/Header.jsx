import React from "react";
import Logo from './assets/rohit logo.jpeg'
import { IoIosAirplane } from "react-icons/io";
import pic from './assets/flght.jpg'
import './index.css'


function Header(){

    return(
        <>
        <div className="nav">
            <div className="nav-part-1">
                <img src={Logo} alt="logo"/>
                <IoIosAirplane className="icon"/>
                <IoIosAirplane />
              
                <ul>
                    <li>Home</li>
                    <li>New Flight</li>
                    <li>Pre-Owned Cars</li>
                    <li>Services</li>
                    <li>Finance & Offers</li>
                    <li>Explore</li>
                    <li>Contact Us</li>
                    <li>Booking Now</li>
                </ul>
            </div>
        </div>
            <div className="img1">
            <img src={pic} alt="" height="580px" width="100%"/>
        </div>
        
        </>
    )

}

export default Header
