import React, { useEffect, useState } from "react";
import axios from 'axios'


const Crud=()=>{


 const [Data,setData]=useState([])
 const [editid, seteditid]=useState(null)


    useEffect( ()=>{
        axios.get("http://localhost:3000/hoote").then( (res)=>{

            setData(res.data);
            
        }).catch((err)=>{

            console.log(err);
            
        })

    },[])

    let del=(id)=>{

        axios.delete(`http://localhost:3000/hoote/${id}`).then(()=>{
            alert("Data Daleted")
            setData( Data.filter((e)=> e.id !== id))
        })


    }

    const openform=(user)=>{
      seteditid (user)
    }

    return(
        <>
        {/* npm i axios */}
        <h1>show data</h1>
            {/* {
                Data.map((e)=>(
                <div>
                    <h2>{e.name}</h2>
                    <p>{e.carmodel}</p>
                </div>
                ))
            } */}



   <table border={5}>
        <thead>
          <tr>
            <th>name</th>
            <th>age</th>
            <th>city</th>
            <th>checkin</th>
            <th>chekout</th>
            <th>price</th>
            <th>pepal</th>
            <th>total</th>
            <th>Delete</th>
            <th>edit</th>
          </tr>
        </thead>
        <tbody>
          {Data.map((e) => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.age}</td>
              <td>{e.city}</td>
              <td>{e.checkin}</td>
              <td>{e.chekout}</td>
              <td>{e.price}</td>
              <td>{e.pepal}</td>
              <td>{e.price*e.pepal}</td>
              <td onClick={()=>{del(e.id)}}>Delete</td>
              <td onClick={()=>{del(e.id)}}>edit</td>

            </tr>
          ))}
        </tbody>
      </table>
      {editid && (<h1>hello</h1>)}
        </>
    )
}
export default Crud