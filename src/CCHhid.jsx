import React, {  useState } from "react";
import Mycontext from "./MyContext";
import { useContext } from "react";


const CCHhid =()=>{

    const theme =useContext( Mycontext );
    const [color, setColor]=useState("black");


     const changeColor=()=>{
        setColor(color === "black" ? "red":"blue")
     };
    // const theme =useContext( Mycontext )
  <>
 <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 style={{ color: color }}>GiHomeGarage</h1>
      <button 
        onClick={changeColor} 
        style={{ padding: "10px 20px", cursor: "pointer" }}
      >
        Change Text Color
      </button>
     </div>



       <div style={theme.dark}>
        <h3>Child Data</h3>
        <p>My Name is </p>
        </div>
        

        </>

};


export default CCHhid