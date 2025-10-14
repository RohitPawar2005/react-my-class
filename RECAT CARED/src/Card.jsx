import React from "react";
import './Card.css'
import img from './assets/Rohit 1.jpg'
import img2 from './assets/Rohit1234.jpeg'
import img3 from './assets/Rohit12345.jpeg'
import img4 from './assets/rohit2.jpeg'
import img5 from './assets/rohit3.jpeg'  
import img6 from './assets/rohit4.jpeg'





function Card() {
    return (
        <>
          <div className="card">
            <img src={img} alt="" />
            <h3 className="h3"> SWEET - RASGULLA</h3>
            
          </div> 


          <br />
           <div className="card">
            <img src={img2} alt="" />
            <h3 className="h3">SWEET - MEETHI</h3>
           </div><br />

           <div className="card">
            <img src={img3} alt="" />
            <h3 className="h3">SWEET - LADOO</h3>
           </div><br />


          <div className="card">
            <img src={img4} alt="" />
            <h3 className="h3">SWEET - KAJU KATLI </h3>
          </div> <br />

          <div className="card">
            <img src={img5} alt="" />
            <h3 className="h3">SWEET - BARFI</h3>
          </div> <br />


          <div className="card">
            <img src={img6} alt="" />
            <h3 className="h3">SWEET - PADA</h3>
          </div>  <br />    
        </>
    );
}
export default Card