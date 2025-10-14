import recat from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Rhome";
import About from "./Rabout";    
import Contact from "./Rcontact";
import Services from "./Rservices";
import Layout from "./Layout";


const App=()=>{
    return(
         <>
         <h1>ROUTING</h1>

        <Routes>
        
        <Route path="/" element={<Layout/>}>
     
            <Route path="/" element={<Home/>}/> 
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/services" element={<Services/>}/>
            <Route path="*" element={<h1>Error</h1>}/>



        </Route>

        
        </Routes>
         

       </>
     

    )
}
export default App;