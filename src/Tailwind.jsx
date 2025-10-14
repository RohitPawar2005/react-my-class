import React from "react";
import "./Tailwind.css";
import pic from "./assets/rohit logo.jpeg"
import pic2 from "./assets/flght.jpg"




const App=()=>{
    return(
     <> 
          <header className="w-full h-15 flex justify-around items-center border-2">
           <img src={pic} alt="" className="h-[50px] w-[30px] m-0"/>
           <nav>
            <ul className="items-center hover:bg-amber-300 hidden sm:flex gap-3">
                <li>Home </li>
                <li>Aboat </li>
                <li>Service </li>
                <li>Ragister</li>
                <li>contant</li>

                


            </ul>
    
           </nav>
            <button className=" flex border p-2 text-blue-600 bg-amber-700">okkk</button>

          </header>

        <img src={pic2} alt="" className="w-full" /> 
        
       
     </>
    )
}
export default App
