import React from "react";
import "./Tailwind.css";
import pic from "./assets/rohit logo.jpeg"



const App=()=>{
    return(
     <> 
          <header >
           <img src={pic} alt="w-full flex justify- around items -center" />
           <nav>
            <ul>
                <li>Home </li>
                <li>Abuat </li>
                <li>Service </li>
                <li>Ragister</li>
                <li>contant</li>

                


            </ul>
            <button>okkk</button>
           </nav>
          </header>
     </>
    )
}
export default App
