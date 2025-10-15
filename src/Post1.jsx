import axios from "axios";
import React,{useState} from "react";

import { useNavigate } from "react-router-dom";

const Post=()=>{

        const navigate=useNavigate()


        const [formData, setformData]=useState({
    
            name:"",
            carmodel:"",
            color:"",
            fueltype:"",
            price:""

        })
    
        let handlesubmit=(e)=>{
            e.preventDefault()

            axios.post("http://localhost:3000/hoote",formData).then(()=>{
                alert("car book")
                navigate('/home')
            })
        }


        const changeinp=(e)=>{
            setformData({
                ...formData,
                [e.target.name]:e.target.value
    
            }
        )
        }
    

    return(
        <>
        <form onSubmit={handlesubmit}>
        enter name <input type="text"  name='name' value={formData.name} onChange={changeinp} /><br /> <br />
        enter car model <input type="text"  name='carmodel'value={formData.carmodel} onChange={changeinp} /><br /> <br />


        enter color 
        <select name="color" id="" value={formData.color} onChange={changeinp}>
            <option value="red">red</option>
            <option value="blue">blue</option>
            <option value="black">black</option>
            <option value="green">green</option>
        </select>

        
        <br /> <br />
        enter fuel type <input type="text" name='fueltype' value={formData.fueltype} onChange={changeinp} /><br /> <br />

        <button type="submit">Book Now</button>
        </form>
        </>
    )
}

export default Post