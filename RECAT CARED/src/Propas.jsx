import React from "react";
import Chail from "./Chail";
im

const App=()=>{
    return(
        <>
        <div className="border-4 w-70 ">
        <h1>Props</h1>
        <img src={img} alt="" />
         <Child title="car"  brand="BMW" Price="₹ 50000" Des="Goods" />
         </div>

         <div className="border-4 w-70">
         <img src={img2} alt=""  />
         <Child title="car"  brand="Audi" Price="₹ 100000" Des="Goods" />
         </div>

         <div className="border-4 w-70">
         <img src={img3} alt="" />
         <Child title="car"  brand="mh" Price="₹ 8000000" Des="Goods" />
         </div>
         </>
    )
}


        
    

export default App 

