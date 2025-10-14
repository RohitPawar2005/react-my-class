import React from "react"
import Chaild from "./Chaild" 


const App=()=>{






    let Title ="cloth"
    let Brand="zara"
    let Price="1000"
    let Des="Good"

  
    return(
        <>
            <h1>props </h1>
            
             
            
            
            <Chaild tital="cloth" brand="zara" price="1000" des="Good" />
            <Chaild tital="shoes" brand="nike" price="2000" des="Very Good" />
            <Chaild tital="watch" brand="rolex" price="5000" des="Best" />
            <Chaild tital="mobile" brand="oneplus" price="3000" des="Excellent" />
            <Chaild tital="laptop" brand="dell" price="4000" des="Superb" />       
        </> 
        
    )  
}
export default App