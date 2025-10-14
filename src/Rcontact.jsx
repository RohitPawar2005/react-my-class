import recat from "react";
import { useNavigate } from "react-router-dom";
 const Contact=()=>{
   
        let  navigate = useNavigate()
        return(
            <>
              <h1>contecayt page </h1>
              <button onClick={()=>{ navigate('/about')}}> go to abuat page </button>
            </>
        )
 }
   
   
export default Contact;