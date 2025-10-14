import React from "react";




// const Chaild=({title,brand,price,des})=>{
const Chaild=(Props)=>{

    let {Title,Brand,Price,Des}=clothas

    return( 
        <>
            <h1> {Title} </h1>
            <h2> {Brand} </h2>
            <h2> {Price} </h2>
            <h2> {Des} </h2>    
        </> 
    )
}
export default Chaild   